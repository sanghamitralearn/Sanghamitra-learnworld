// Logic, Deduction and Patterns — Grade 8, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch22-logic-deduction-patterns-level-3.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch22LogicDeductionPatternsL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-22-logic-deduction-patterns";
const CHAPTER_NAME = "Logic, Deduction and Patterns";
const LEVEL = 3;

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
    "question": "Three team members A, B and C are each a truth-teller or a liar. Each says something about how many of the three are liars. How many of the three are liars? Given: A says: At most \\(1\\) of us is a liar. Given: B says: Exactly \\(2\\) of us are liars. Given: C says: At least \\(1\\) of us is a liar.",
    "options": [
      {
        "text": "None",
        "correct": false,
        "feedback": "Chose None. Assumed all three tell the truth. Then C's claim that at least \\(1\\) is a liar would be false, a clash. So at least one person lies, and None is not possible.",
        "misconceptionId": "G8-COMPLEMENT:w1-A"
      },
      {
        "text": "Two",
        "correct": false,
        "feedback": "Chose Two. Took B's claim of exactly \\(2\\) as true. Then A's claim \"at most \\(1\\)\" would be false, so A would also lie, making \\(3\\) liars, which contradicts B. B is the liar, and the answer is \\(1\\).",
        "misconceptionId": "G8-ATLEAST:w1-B"
      },
      {
        "text": "One",
        "correct": true,
        "feedback": "Correct. If nobody lied, C's claim \"at least \\(1\\) of us is a liar\" would be false, a clash. B's claim of exactly \\(2\\) cannot hold, since then A's claim of at most \\(1\\) would be false and A would be a third liar. So only B lies, and the number of liars is \\(1\\)."
      },
      {
        "text": "Three",
        "correct": false,
        "feedback": "Chose Three. Counted all three as liars because the claims differ. But if all three lied, C's claim \"at least \\(1\\) of us is a liar\" would be true, a clash. The number of liars is \\(1\\).",
        "misconceptionId": "G8-COUNT:w1-D"
      }
    ],
    "retryHint": "Try each possible number of liars (\\(0\\), \\(1\\), \\(2\\), \\(3\\)) and see which statements would then be true.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers puzzles about how many speakers are liars.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPLEMENT:w1-A",
        "description": "Chose None",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Assumed all three tell the truth.",
        "remediation": "Then C's claim that at least \\(1\\) is a liar would be false, a clash. So at least one person lies, and None is not possible."
      },
      {
        "misconceptionId": "G8-ATLEAST:w1-B",
        "description": "Chose Two",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Took B's claim of exactly \\(2\\) as true.",
        "remediation": "Then A's claim \"at most \\(1\\)\" would be false, so A would also lie, making \\(3\\) liars, which contradicts B. B is the liar, and the answer is \\(1\\)."
      },
      {
        "misconceptionId": "G8-COUNT:w1-D",
        "description": "Chose Three",
        "rootCause": "Counting Off-By-One — Counted all three as liars because the claims differ.",
        "remediation": "But if all three lied, C's claim \"at least \\(1\\) of us is a liar\" would be true, a clash. The number of liars is \\(1\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "question": "Which statement must be true whenever the statement given is true? Given: If a number is a multiple of \\(8\\), then the number is even.",
    "options": [
      {
        "text": "If a number is not a multiple of \\(8\\), then the number is odd",
        "correct": false,
        "feedback": "Chose If a number is not a multiple of \\(8\\), then the number is odd. Negated both parts but kept their order, which builds the inverse; a number that is not a multiple of \\(8\\), such as \\(6\\), can be even.",
        "misconceptionId": "G8-OVERLAP:w2-A"
      },
      {
        "text": "If a number is even, then the number is a multiple of \\(8\\)",
        "correct": false,
        "feedback": "Chose If a number is even, then the number is a multiple of \\(8\\). Swapped the two parts and treated the converse as the same statement; an even number such as \\(6\\) is not a multiple of \\(8\\).",
        "misconceptionId": "G8-SWAP:w2-B"
      },
      {
        "text": "If a number is odd, then the number is a multiple of \\(8\\)",
        "correct": false,
        "feedback": "Chose If a number is odd, then the number is a multiple of \\(8\\). Swapped the parts and negated only the new if part; a number that is odd cannot be a multiple of \\(8\\), since every multiple of \\(8\\) is even.",
        "misconceptionId": "G8-SWAP:w2-C"
      },
      {
        "text": "If a number is odd, then the number is not a multiple of \\(8\\)",
        "correct": true,
        "feedback": "Correct. Negating both parts and swapping them gives the contrapositive: if a number is odd, then the number is not a multiple of \\(8\\). It is true in every case where the given statement is true."
      }
    ],
    "retryHint": "Write the if part and the then part on separate lines, then test each option with a few numbers such as \\(6\\), \\(8\\) and \\(16\\).",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the contrapositive of an if-then statement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:w2-A",
        "description": "Chose If a number is not a multiple of \\(8\\), then the number is odd",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Negated both parts but kept their order, which builds the inverse; a number that is not a multiple of \\(8\\), such as \\(6\\), can be even.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-SWAP:w2-B",
        "description": "Chose If a number is even, then the number is a multiple of \\(8\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two parts and treated the converse as the same statement; an even number such as \\(6\\) is not a multiple of \\(8\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G8-SWAP:w2-C",
        "description": "Chose If a number is odd, then the number is a multiple of \\(8\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the parts and negated only the new if part; a number that is odd cannot be a multiple of \\(8\\), since every multiple of \\(8\\) is even.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "question": "Five pupils join a queue, with no two at the same place. Which list shows exactly the places A could take? Given: A is ahead of B. Given: A is behind C. Given: D is behind B.",
    "options": [
      {
        "text": "2nd or 3rd",
        "correct": true,
        "feedback": "Correct. C is ahead of A, so A is 2nd or lower. B and D are behind A, so A is 3rd or higher, and E can join before or after A, so A is 2nd or 3rd."
      },
      {
        "text": "1st, 2nd or 3rd",
        "correct": false,
        "feedback": "Chose 1st, 2nd or 3rd. Left out the fact that A is behind C. C is ahead of A, so A cannot be 1st.",
        "misconceptionId": "G8-INCOMPLETE:w3-B"
      },
      {
        "text": "2nd, 3rd or 4th",
        "correct": false,
        "feedback": "Chose 2nd, 3rd or 4th. Left out the fact that D is behind B, so only B seemed to be behind A. B and D are both behind A, so A cannot be 4th.",
        "misconceptionId": "G8-INCOMPLETE:w3-C"
      },
      {
        "text": "2nd only",
        "correct": false,
        "feedback": "Chose 2nd only. Left E out of the queue, so C, A, B and D filled the first four places in a fixed order. E can join before A, so A could also be 3rd.",
        "misconceptionId": "G8-INCOMPLETE:w3-D"
      }
    ],
    "retryHint": "Count how many pupils must be ahead of A and how many must be behind A, then see how many places that leaves for A.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers which places a person can take.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:w3-B",
        "description": "Chose 1st, 2nd or 3rd",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the fact that A is behind C.",
        "remediation": "C is ahead of A, so A cannot be 1st."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w3-C",
        "description": "Chose 2nd, 3rd or 4th",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the fact that D is behind B, so only B seemed to be behind A.",
        "remediation": "B and D are both behind A, so A cannot be 4th."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w3-D",
        "description": "Chose 2nd only",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left E out of the queue, so C, A, B and D filled the first four places in a fixed order.",
        "remediation": "E can join before A, so A could also be 3rd."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "question": "A table lists the tiles in the first four patterns of a border, and the patterns go on in the same way. How many tiles are in pattern \\(40\\)? Terms: \\(1\\) | \\(3\\); \\(2\\) | \\(7\\); \\(3\\) | \\(11\\); \\(4\\) | \\(15\\)",
    "options": [
      {
        "text": "\\(163\\)",
        "correct": false,
        "feedback": "Chose \\(163\\). Added the first count to \\(40\\) steps of \\(4\\) (\\(40 × 4 = 160\\), then \\(3 + 160\\), which is \\(163\\)), which is one step too many. Pattern \\(40\\) is \\(39\\) steps after pattern \\(1\\), so \\(3 + 39 × 4\\), which is \\(159\\).",
        "misconceptionId": "G8-MULTIPLES:w4-A"
      },
      {
        "text": "\\(159\\)",
        "correct": true,
        "feedback": "Correct. Each pattern adds \\(4\\), so the count is \\(4\\) times the pattern number minus \\(1\\) (pattern \\(1\\) gives \\(4 − 1\\), which is \\(3\\)). For pattern \\(40\\), \\(4 × 40 = 160\\) and \\(160 − 1\\), which is \\(159\\)."
      },
      {
        "text": "\\(156\\)",
        "correct": false,
        "feedback": "Chose \\(156\\). Found \\(39\\) steps of \\(4\\), \\(39 × 4 = 156\\), and gave that as the answer without the \\(3\\) tiles of pattern \\(1\\). Adding them, \\(3 + 156\\), which is \\(159\\).",
        "misconceptionId": "G8-INCOMPLETE:w4-C"
      },
      {
        "text": "\\(160\\)",
        "correct": false,
        "feedback": "Chose \\(160\\). Multiplied the pattern number by the step, \\(40 × 4 = 160\\), and left out the constant, which is \\(−1\\) here. Pattern \\(1\\) gives \\(4 − 1\\), which is \\(3\\), so pattern \\(40\\) has \\(159\\).",
        "misconceptionId": "G8-INCOMPLETE:w4-D"
      }
    ],
    "retryHint": "Find the step between neighbouring patterns, then count the steps from the first pattern to the pattern asked for and add them to the first count.",
    "backward": "Stage 9 Chapter 9 covers the nth term of a linear sequence and using it to find a term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MULTIPLES:w4-A",
        "description": "Chose \\(163\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Added the first count to \\(40\\) steps of \\(4\\) (\\(40 × 4 = 160\\), then \\(3 + 160\\), which is \\(163\\)), which is one step too many.",
        "remediation": "Pattern \\(40\\) is \\(39\\) steps after pattern \\(1\\), so \\(3 + 39 × 4\\), which is \\(159\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w4-C",
        "description": "Chose \\(156\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found \\(39\\) steps of \\(4\\), \\(39 × 4 = 156\\), and gave that as the answer without the \\(3\\) tiles of pattern \\(1\\).",
        "remediation": "Adding them, \\(3 + 156\\), which is \\(159\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w4-D",
        "description": "Chose \\(160\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the pattern number by the step, \\(40 × 4 = 160\\), and left out the constant, which is \\(−1\\) here.",
        "remediation": "Pattern \\(1\\) gives \\(4 − 1\\), which is \\(3\\), so pattern \\(40\\) has \\(159\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "question": "A teacher has fewer than \\(100\\) stickers. They fit into packs of \\(7\\) with none left over, and shared among \\(8\\) pupils they leave \\(6\\) over. What is the greatest number of stickers the teacher could have?",
    "options": [
      {
        "text": "\\(98\\)",
        "correct": false,
        "feedback": "Chose \\(98\\). Found the greatest number of stickers that makes packs of \\(7\\) with none left, \\(98\\), but \\(98\\) shared among \\(8\\) pupils leaves \\(2\\), not \\(6\\). The next lower number that works for packs of \\(7\\) is tested, and \\(70\\) leaves \\(6\\).",
        "misconceptionId": "G8-COMPLEMENT:w5-A"
      },
      {
        "text": "\\(94\\)",
        "correct": false,
        "feedback": "Chose \\(94\\). Found the greatest number below \\(100\\) that leaves \\(6\\) when shared among \\(8\\), \\(94\\), but \\(94\\) is not a multiple of \\(7\\) because \\(7 × 13 = 91\\) and \\(94\\) is \\(3\\) more. \\(70\\) is a multiple of \\(7\\) and leaves \\(6\\) when shared among \\(8\\).",
        "misconceptionId": "G8-COMPARE:w5-B"
      },
      {
        "text": "\\(70\\)",
        "correct": true,
        "feedback": "Correct. The multiples of \\(7\\) from the top are \\(98\\), \\(91\\), \\(84\\), \\(77\\), \\(70\\). Only \\(70\\) leaves remainder \\(6\\) on division by \\(8\\), since \\(64 + 6\\), which is \\(70\\)."
      },
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). Swapped the conditions: \\(48\\) is a multiple of \\(8\\) that leaves \\(6\\) on division by \\(7\\). The teacher has packs of \\(7\\) with none left over and \\(6\\) left when sharing among \\(8\\), which is \\(70\\).",
        "misconceptionId": "G8-SWAP:w5-D"
      }
    ],
    "retryHint": "List the multiples of \\(7\\) below \\(100\\) from the top and test each one against the sharing among \\(8\\).",
    "backward": "Grade \\(8\\) Chapter N1, multiples and remainders; the greatest or least number meeting remainder conditions is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers extremal divisibility.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPLEMENT:w5-A",
        "description": "Chose \\(98\\)",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Found the greatest number of stickers that makes packs of \\(7\\) with none left, \\(98\\), but \\(98\\) shared among \\(8\\) pupils leaves \\(2\\), not \\(6\\).",
        "remediation": "The next lower number that works for packs of \\(7\\) is tested, and \\(70\\) leaves \\(6\\)."
      },
      {
        "misconceptionId": "G8-COMPARE:w5-B",
        "description": "Chose \\(94\\)",
        "rootCause": "Values Not Actually Compared — Found the greatest number below \\(100\\) that leaves \\(6\\) when shared among \\(8\\), \\(94\\), but \\(94\\) is not a multiple of \\(7\\) because \\(7 × 13 = 91\\) and \\(94\\) is \\(3\\) more.",
        "remediation": "\\(70\\) is a multiple of \\(7\\) and leaves \\(6\\) when shared among \\(8\\)."
      },
      {
        "misconceptionId": "G8-SWAP:w5-D",
        "description": "Chose \\(48\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the conditions: \\(48\\) is a multiple of \\(8\\) that leaves \\(6\\) on division by \\(7\\).",
        "remediation": "The teacher has packs of \\(7\\) with none left over and \\(6\\) left when sharing among \\(8\\), which is \\(70\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis of deduction and patterns",
    "question": "A counter starts at a whole number from \\(1\\) to \\(12\\), and then \\(6\\) is added at each move. Exactly two of the three statements about the start are true. What is the number on the counter after \\(11\\) moves? Given: P says: The start is less than \\(5\\). Given: Q says: The start is less than \\(6\\). Given: R says: The start is less than \\(8\\).",
    "options": [
      {
        "text": "\\(73\\)",
        "correct": false,
        "feedback": "Chose \\(73\\). Took the start as \\(7\\), which makes only R true, and used \\(7 + 11 × 6 = 73\\). Exactly two statements must be true, so the start is \\(5\\) and \\(5 + 66 = 71\\).",
        "misconceptionId": "G8-WORKBACK:w6-A"
      },
      {
        "text": "\\(77\\)",
        "correct": false,
        "feedback": "Chose \\(77\\). Added \\(6\\) twelve times from \\(5\\), \\(5 + 12 × 6 = 77\\), which is the number after \\(12\\) moves. After \\(11\\) moves the number is \\(5 + 66 = 71\\).",
        "misconceptionId": "G8-WRONGOP:w6-B"
      },
      {
        "text": "\\(70\\)",
        "correct": false,
        "feedback": "Chose \\(70\\). Took the start as \\(4\\), which makes all three statements true, and used \\(4 + 11 × 6 = 70\\). Exactly two must be true, so the start is \\(5\\) and \\(5 + 66 = 71\\).",
        "misconceptionId": "G8-WORKBACK:w6-C"
      },
      {
        "text": "\\(71\\)",
        "correct": true,
        "feedback": "Correct. Starts below \\(5\\) make all three true, starts of \\(6\\) and \\(7\\) make only R true, and \\(8\\) or more make none true. Only the start \\(5\\) makes exactly two true. After \\(11\\) moves the number is \\(5 + 11 × 6 = 71\\)."
      }
    ],
    "retryHint": "Test each possible start against the three statements and keep the one that makes exactly two true, then add the moves.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers deduction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:w6-A",
        "description": "Chose \\(73\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Took the start as \\(7\\), which makes only R true, and used \\(7 + 11 × 6 = 73\\).",
        "remediation": "Exactly two statements must be true, so the start is \\(5\\) and \\(5 + 66 = 71\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:w6-B",
        "description": "Chose \\(77\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(6\\) twelve times from \\(5\\), \\(5 + 12 × 6 = 77\\), which is the number after \\(12\\) moves.",
        "remediation": "After \\(11\\) moves the number is \\(5 + 66 = 71\\)."
      },
      {
        "misconceptionId": "G8-WORKBACK:w6-C",
        "description": "Chose \\(70\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Took the start as \\(4\\), which makes all three statements true, and used \\(4 + 11 × 6 = 70\\).",
        "remediation": "Exactly two must be true, so the start is \\(5\\) and \\(5 + 66 = 71\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "question": "Three pupils A, B and C each give one talk, and the talks are on three different days. On which day does C talk? Given: B talks on Wednesday. Given: C does not talk on Monday.",
    "options": [
      {
        "text": "Tuesday",
        "correct": true,
        "feedback": "Correct. B has Wednesday, so C cannot have it, and C does not talk on Monday. That leaves Tuesday for C."
      },
      {
        "text": "Monday",
        "correct": false,
        "feedback": "Chose Monday. Read \"C does not talk on Monday\" as \"C talks on Monday\". The clue rules Monday out for C, so C does not talk on Monday.",
        "misconceptionId": "G8-CLUEREV:w7-B"
      },
      {
        "text": "Wednesday",
        "correct": false,
        "feedback": "Chose Wednesday. Used the clue that rules out Monday and picked the next day, but B already talks on Wednesday. Each day has only one talk, so C cannot talk then.",
        "misconceptionId": "G8-CLUEREV:w7-C"
      },
      {
        "text": "Monday or Tuesday",
        "correct": false,
        "feedback": "Chose Monday or Tuesday. Used only the clue about B and ruled out Wednesday for C, which leaves two days. The clue about C also rules out Monday, so only Tuesday is left.",
        "misconceptionId": "G8-CLUEREV:w7-D"
      }
    ],
    "retryHint": "Cross out the day that B has, then cross out the day that the other clue rules out for C, and read what is left.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a grid of two attributes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CLUEREV:w7-B",
        "description": "Chose Monday",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read \"C does not talk on Monday\" as \"C talks on Monday\".",
        "remediation": "The clue rules Monday out for C, so C does not talk on Monday."
      },
      {
        "misconceptionId": "G8-CLUEREV:w7-C",
        "description": "Chose Wednesday",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Used the clue that rules out Monday and picked the next day, but B already talks on Wednesday.",
        "remediation": "Each day has only one talk, so C cannot talk then."
      },
      {
        "misconceptionId": "G8-CLUEREV:w7-D",
        "description": "Chose Monday or Tuesday",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Used only the clue about B and ruled out Wednesday for C, which leaves two days.",
        "remediation": "The clue about C also rules out Monday, so only Tuesday is left."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "question": "Each term of the pattern is \\(4\\) more than the one before. Which of these numbers is a term of the pattern? Terms: \\(3\\), \\(7\\), \\(11\\), \\(15\\)",
    "options": [
      {
        "text": "\\(85\\)",
        "correct": false,
        "feedback": "Chose \\(85\\). Tested \\(85 − 1 = 84\\) as a multiple of \\(4\\), which checks remainder \\(1\\). Every term leaves remainder \\(3\\) on division by \\(4\\), and \\(85\\) leaves remainder \\(1\\).",
        "misconceptionId": "G8-REMAINDER:w8-A"
      },
      {
        "text": "\\(83\\)",
        "correct": true,
        "feedback": "Correct. Every term leaves remainder \\(3\\) on division by \\(4\\), because the pattern starts at \\(3\\) and adds \\(4\\). Of the four numbers only \\(83\\) leaves remainder \\(3\\), and \\(83 = 3 + 20 × 4\\)."
      },
      {
        "text": "\\(93\\)",
        "correct": false,
        "feedback": "Chose \\(93\\). Took \\(93\\) because it is a multiple of the first term, \\(3 × 31 = 93\\). Every term leaves remainder \\(3\\) on division by \\(4\\), and \\(93\\) leaves remainder \\(1\\).",
        "misconceptionId": "G8-MULTIPLES:w8-C"
      },
      {
        "text": "\\(84\\)",
        "correct": false,
        "feedback": "Chose \\(84\\). Looked for a multiple of \\(4\\), because the pattern adds \\(4\\) each time, and ignored the first term. Every term leaves remainder \\(3\\), and \\(84\\) leaves remainder \\(0\\).",
        "misconceptionId": "G8-CONDITION:w8-D"
      }
    ],
    "retryHint": "Find what remainder the first term leaves on division by the number that is added, then test each choice.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers invariants.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REMAINDER:w8-A",
        "description": "Chose \\(85\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Tested \\(85 − 1 = 84\\) as a multiple of \\(4\\), which checks remainder \\(1\\).",
        "remediation": "Every term leaves remainder \\(3\\) on division by \\(4\\), and \\(85\\) leaves remainder \\(1\\)."
      },
      {
        "misconceptionId": "G8-MULTIPLES:w8-C",
        "description": "Chose \\(93\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Took \\(93\\) because it is a multiple of the first term, \\(3 × 31 = 93\\).",
        "remediation": "Every term leaves remainder \\(3\\) on division by \\(4\\), and \\(93\\) leaves remainder \\(1\\)."
      },
      {
        "misconceptionId": "G8-CONDITION:w8-D",
        "description": "Chose \\(84\\)",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Looked for a multiple of \\(4\\), because the pattern adds \\(4\\) each time, and ignored the first term.",
        "remediation": "Every term leaves remainder \\(3\\), and \\(84\\) leaves remainder \\(0\\)."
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
    "question": "Four runners A, B, C and D finished a race with no ties, and D finished before A. Exactly one of the three statements is true. Who finished first? Given: Statement P: B finished last. Given: Statement Q: C finished first. Given: Statement R: C finished before B.",
    "options": [
      {
        "text": "A",
        "correct": false,
        "feedback": "Chose A. Read \"D finished before A\" the wrong way round, as if A had finished before D. The facts say D finished before A, so A cannot be first.",
        "misconceptionId": "G8-CLUEREV:d1-A"
      },
      {
        "text": "D",
        "correct": true,
        "feedback": "Correct. If C finished first, Q and R would both be true, so Q is false. If B finished last, C would be before B and both P and R would be true, so P is false. So R is the one true statement: C finished before B, and C is not first. With D before A, only D can be first."
      },
      {
        "text": "C",
        "correct": false,
        "feedback": "Chose C. Took Statement Q as the true one and stopped without testing the others. If C finished first, then C finished before B too, so both Q and R are true, which is two true statements.",
        "misconceptionId": "G8-INCOMPLETE:d1-C"
      },
      {
        "text": "B",
        "correct": false,
        "feedback": "Chose B. Took the opposite of \"B finished last\" to be \"B finished first\". The opposite only says B did not finish last. If B were first, C could not be before B, and then P is false, Q is false and R is false, so none is true.",
        "misconceptionId": "G8-WRONGOP:d1-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers puzzles with exactly one true statement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CLUEREV:d1-A",
        "description": "Chose A",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read \"D finished before A\" the wrong way round, as if A had finished before D.",
        "remediation": "The facts say D finished before A, so A cannot be first."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d1-C",
        "description": "Chose C",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took Statement Q as the true one and stopped without testing the others.",
        "remediation": "If C finished first, then C finished before B too, so both Q and R are true, which is two true statements."
      },
      {
        "misconceptionId": "G8-WRONGOP:d1-D",
        "description": "Chose B",
        "rootCause": "Wrong Operation Substituted — Took the opposite of \"B finished last\" to be \"B finished first\".",
        "remediation": "The opposite only says B did not finish last. If B were first, C could not be before B, and then P is false, Q is false and R is false, so none is true."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "question": "Exactly one of X and Y is sufficient but not necessary for a number to leave remainder \\(1\\) on division by \\(3\\). What is the greatest number below \\(96\\) that satisfies that one of X and Y? Given: X: a number leaves remainder \\(1\\) on division by \\(6\\). Given: Y: a number is not a multiple of \\(3\\). Given: Sufficient means enough on its own to guarantee the result; necessary means the result cannot happen without it.",
    "options": [
      {
        "text": "\\(91\\)",
        "correct": true,
        "feedback": "Correct. X is sufficient, since six times a whole number plus \\(1\\) leaves remainder \\(1\\) on division by \\(3\\), and not necessary, since \\(4\\) leaves remainder \\(1\\) on division by \\(3\\) and remainder \\(4\\) on division by \\(6\\). Y is not sufficient, since \\(5\\) meets Y. The numbers meeting X below \\(96\\) end at \\(6 × 15 + 1 = 91\\)."
      },
      {
        "text": "\\(94\\)",
        "correct": false,
        "feedback": "Chose \\(94\\). Found the greatest number below \\(96\\) that leaves remainder \\(1\\) on division by \\(3\\), which is \\(94\\), and ignored both conditions; \\(94\\) leaves remainder \\(4\\) on division by \\(6\\), so it does not meet X.",
        "misconceptionId": "G8-OVERLAP:d2-B"
      },
      {
        "text": "\\(90\\)",
        "correct": false,
        "feedback": "Chose \\(90\\). Read remainder \\(1\\) on division by \\(6\\) as being a multiple of \\(6\\) and took the greatest multiple of \\(6\\) below \\(96\\); \\(90\\) leaves remainder \\(0\\) on division by \\(6\\), so it does not meet X.",
        "misconceptionId": "G8-COMPARE:d2-C"
      },
      {
        "text": "\\(95\\)",
        "correct": false,
        "feedback": "Chose \\(95\\). Used Y, which is necessary but not sufficient, and took the greatest number below \\(96\\) that is not a multiple of \\(3\\); \\(5\\) meets Y and leaves remainder \\(2\\) on division by \\(3\\), so Y does not guarantee remainder \\(1\\).",
        "misconceptionId": "G8-COMPARE:d2-D"
      }
    ],
    "backward": "Chapter N1, remainders and multiples; extended here beyond Stage 9 to separate necessary from sufficient conditions and find the greatest number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:d2-B",
        "description": "Chose \\(94\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found the greatest number below \\(96\\) that leaves remainder \\(1\\) on division by \\(3\\), which is \\(94\\), and ignored both conditions; \\(94\\) leaves remainder \\(4\\) on division by \\(6\\), so it does not meet X.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-COMPARE:d2-C",
        "description": "Chose \\(90\\)",
        "rootCause": "Values Not Actually Compared — Read remainder \\(1\\) on division by \\(6\\) as being a multiple of \\(6\\) and took the greatest multiple of \\(6\\) below \\(96\\); \\(90\\) leaves remainder \\(0\\) on division by \\(6\\), so it does not meet X.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G8-COMPARE:d2-D",
        "description": "Chose \\(95\\)",
        "rootCause": "Values Not Actually Compared — Used Y, which is necessary but not sufficient, and took the greatest number below \\(96\\) that is not a multiple of \\(3\\); \\(5\\) meets Y and leaves remainder \\(2\\) on division by \\(3\\), so Y does not guarantee remainder \\(1\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "question": "Three friends A, B and C each have one drink, one snack and one seat, and no two share any of them. Which statement is true? Given: If A drinks tea, then B sits in seat \\(3\\). Given: C sits in seat \\(3\\). Given: The tea drinker eats the apple. Given: The milk drinker sits in seat \\(2\\). Given: The person in seat \\(3\\) eats the nut.",
    "options": [
      {
        "text": "A drinks tea",
        "correct": false,
        "feedback": "Chose A drinks tea. Used the if-then only when A drinks tea and never turned it round, so A drinking tea stayed possible. B is not in seat \\(3\\), so by the contrapositive A does not drink tea.",
        "misconceptionId": "G8-INCOMPLETE:d3-A"
      },
      {
        "text": "C drinks tea",
        "correct": false,
        "feedback": "Chose C drinks tea. Mixed up the apple and the nut, so the tea drinker became the person in seat \\(3\\). The tea drinker eats the apple and C eats the nut, so C does not drink tea.",
        "misconceptionId": "G8-OTHER:d3-B"
      },
      {
        "text": "A drinks juice",
        "correct": false,
        "feedback": "Chose A drinks juice. Copied seat \\(3\\) into the milk clue, so the milk drinker became C and A was left with juice. The milk drinker sits in seat \\(2\\), and C has seat \\(3\\), so C does not drink milk.",
        "misconceptionId": "G8-CLUEREV:d3-C"
      },
      {
        "text": "B drinks tea",
        "correct": true,
        "feedback": "Correct. C has seat \\(3\\), so B is not in seat \\(3\\). By the contrapositive of the if-then, A does not drink tea. C eats the nut, so C does not drink tea, and the tea drinker B eats the apple."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a grid of three attributes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d3-A",
        "description": "Chose A drinks tea",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the if-then only when A drinks tea and never turned it round, so A drinking tea stayed possible.",
        "remediation": "B is not in seat \\(3\\), so by the contrapositive A does not drink tea."
      },
      {
        "misconceptionId": "G8-OTHER:d3-B",
        "description": "Chose C drinks tea",
        "rootCause": "Not Yet Grouped (Grade 8) — Mixed up the apple and the nut, so the tea drinker became the person in seat \\(3\\).",
        "remediation": "The tea drinker eats the apple and C eats the nut, so C does not drink tea."
      },
      {
        "misconceptionId": "G8-CLUEREV:d3-C",
        "description": "Chose A drinks juice",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Copied seat \\(3\\) into the milk clue, so the milk drinker became C and A was left with juice.",
        "remediation": "The milk drinker sits in seat \\(2\\), and C has seat \\(3\\), so C does not drink milk."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "question": "A pattern starts at \\(5\\) and multiplies by the same whole number each time. Exactly one of A and B is a truth-teller, and the 4th term is less than \\(200\\). What is the first term greater than \\(1\\,000\\)? Given: A says: The 3rd term is \\(45\\). Given: B says: The 2nd term is \\(20\\).",
    "options": [
      {
        "text": "\\(3\\,645\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,645\\). Went one term past the first term over the limit, \\(1\\,215 × 3 = 3\\,645\\). The first term greater than \\(1\\,000\\) is \\(1\\,215\\).",
        "misconceptionId": "G8-PROBTOTAL:d4-A"
      },
      {
        "text": "\\(1\\,280\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,280\\). Took B as the truth-teller, so the multiplier was \\(4\\) and the terms \\(5\\), \\(20\\), \\(80\\), \\(320\\) and \\(1\\,280\\). Then the 4th term is \\(320\\), which is not less than \\(200\\), so B is a liar, the multiplier is \\(3\\) and the answer is \\(1\\,215\\).",
        "misconceptionId": "G8-OTHER:d4-B"
      },
      {
        "text": "\\(1\\,215\\)",
        "correct": true,
        "feedback": "Correct. If A tells the truth the multiplier is \\(3\\), since \\(5 × 3 × 3 = 45\\). If B tells the truth it is \\(4\\), since \\(5 × 4 = 20\\), but then the 4th term is \\(320\\), which is not less than \\(200\\). So the multiplier is \\(3\\) and the terms are \\(5\\), \\(15\\), \\(45\\), \\(135\\), \\(405\\), \\(1\\,215\\), and \\(1\\,215\\) is the first over \\(1\\,000\\)."
      },
      {
        "text": "\\(405\\)",
        "correct": false,
        "feedback": "Chose \\(405\\). Worked out the multiplier \\(3\\) and stopped at \\(405\\), the last term less than \\(1\\,000\\), and gave it as the answer. The first term greater than \\(1\\,000\\) is the next one, \\(405 × 3 = 1\\,215\\).",
        "misconceptionId": "G8-SOLVEEND:d4-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers geometric patterns, deducing a multiplier and a first term over a limit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PROBTOTAL:d4-A",
        "description": "Chose \\(3\\,645\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Went one term past the first term over the limit, \\(1\\,215 × 3 = 3\\,645\\).",
        "remediation": "The first term greater than \\(1\\,000\\) is \\(1\\,215\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d4-B",
        "description": "Chose \\(1\\,280\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Took B as the truth-teller, so the multiplier was \\(4\\) and the terms \\(5\\), \\(20\\), \\(80\\), \\(320\\) and \\(1\\,280\\).",
        "remediation": "Then the 4th term is \\(320\\), which is not less than \\(200\\), so B is a liar, the multiplier is \\(3\\) and the answer is \\(1\\,215\\)."
      },
      {
        "misconceptionId": "G8-SOLVEEND:d4-D",
        "description": "Chose \\(405\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Worked out the multiplier \\(3\\) and stopped at \\(405\\), the last term less than \\(1\\,000\\), and gave it as the answer.",
        "remediation": "The first term greater than \\(1\\,000\\) is the next one, \\(405 × 3 = 1\\,215\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "question": "Strip A repeats the first block of numbers shown, and strip B repeats the second block, with positions counted from \\(1\\). What is the greatest position below \\(1\\,000\\) where A shows \\(7\\) and B shows \\(3\\)? Terms: \\(5\\), \\(9\\), \\(2\\), \\(7\\), \\(4\\), \\(1\\) Terms: \\(6\\), \\(8\\), \\(3\\), \\(9\\), \\(2\\)",
    "options": [
      {
        "text": "\\(987\\)",
        "correct": false,
        "feedback": "Chose \\(987\\). Counted the first position as \\(0\\), so \\(7\\) on strip A is at remainder \\(3\\) on division by \\(6\\) and \\(3\\) on strip B is at remainder \\(2\\) on division by \\(5\\), which \\(987\\) meets. Position \\(1\\) is the first number, so \\(7\\) is at remainder \\(4\\) and \\(3\\) at remainder \\(3\\), which \\(988\\) meets.",
        "misconceptionId": "G8-COUNT:d5-A"
      },
      {
        "text": "\\(994\\)",
        "correct": false,
        "feedback": "Chose \\(994\\). Used only strip A, so \\(994\\) leaves remainder \\(4\\) on division by \\(6\\), but \\(994\\) leaves remainder \\(4\\) on division by \\(5\\), so B shows \\(9\\) there, not \\(3\\). Both strips must match, which gives \\(988\\).",
        "misconceptionId": "G8-INCOMPLETE:d5-B"
      },
      {
        "text": "\\(988\\)",
        "correct": true,
        "feedback": "Correct. A shows \\(7\\) at positions that leave remainder \\(4\\) on division by \\(6\\), and B shows \\(3\\) at positions that leave remainder \\(3\\) on division by \\(5\\). Testing from \\(999\\) down, \\(6 × 164 = 984\\) and \\(984 + 4\\) is \\(988\\), and \\(5 × 197 = 985\\) and \\(985 + 3\\) is \\(988\\), so \\(988\\)."
      },
      {
        "text": "\\(999\\)",
        "correct": false,
        "feedback": "Chose \\(999\\). Mixed up the two strips, using remainder \\(3\\) on division by \\(6\\) and remainder \\(4\\) on division by \\(5\\), which \\(999\\) meets. A is the first block with \\(7\\) at position \\(4\\), and B is the second with \\(3\\) at position \\(3\\), which gives \\(988\\).",
        "misconceptionId": "G8-REMAINDER:d5-D"
      }
    ],
    "backward": "Grade \\(8\\) Chapter N1, multiples and remainders; reading a repeating block by position and finding the greatest number meeting remainder conditions are extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers extremal divisibility.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d5-A",
        "description": "Chose \\(987\\)",
        "rootCause": "Counting Off-By-One — Counted the first position as \\(0\\), so \\(7\\) on strip A is at remainder \\(3\\) on division by \\(6\\) and \\(3\\) on strip B is at remainder \\(2\\) on division by \\(5\\), which \\(987\\) meets.",
        "remediation": "Position \\(1\\) is the first number, so \\(7\\) is at remainder \\(4\\) and \\(3\\) at remainder \\(3\\), which \\(988\\) meets."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d5-B",
        "description": "Chose \\(994\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used only strip A, so \\(994\\) leaves remainder \\(4\\) on division by \\(6\\), but \\(994\\) leaves remainder \\(4\\) on division by \\(5\\), so B shows \\(9\\) there, not \\(3\\).",
        "remediation": "Both strips must match, which gives \\(988\\)."
      },
      {
        "misconceptionId": "G8-REMAINDER:d5-D",
        "description": "Chose \\(999\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Mixed up the two strips, using remainder \\(3\\) on division by \\(6\\) and remainder \\(4\\) on division by \\(5\\), which \\(999\\) meets.",
        "remediation": "A is the first block with \\(7\\) at position \\(4\\), and B is the second with \\(3\\) at position \\(3\\), which gives \\(988\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis of deduction and patterns",
    "question": "A, B and C each took a quiz and scored a whole number from \\(0\\) to \\(15\\). Exactly one of them is a liar. What is the greatest possible total of the scores of A and B? Given: A says: C is a truth-teller. Given: B says: A scored at least \\(14\\). Given: C says: B scored at most \\(10\\).",
    "options": [
      {
        "text": "\\(23\\)",
        "correct": true,
        "feedback": "Correct. If A were the liar, C would be a liar too, which makes two liars. If C were the liar, A’s words would be false, so A would be a liar too. So B is the liar. B’s words are false, so A scored at most \\(13\\), and C tells the truth, so B scored at most \\(10\\). The greatest total is \\(13 + 10 = 23\\)."
      },
      {
        "text": "\\(25\\)",
        "correct": false,
        "feedback": "Chose \\(25\\). Took the words of B as true, so A scored at least \\(14\\) and could score \\(15\\), and \\(15 + 10 = 25\\). But B is the only liar, so A scored at most \\(13\\) and \\(13 + 10 = 23\\).",
        "misconceptionId": "G8-ATLEAST:d6-B"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Used the top score for both, \\(15 + 15 = 30\\), and skipped the deduction. Finding that B is the liar limits A to at most \\(13\\) and B to at most \\(10\\), so the greatest total is \\(23\\).",
        "misconceptionId": "G8-OVERLAP:d6-C"
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Read the opposite of at least \\(14\\) as at most \\(14\\), so \\(14 + 10 = 24\\). Not at least \\(14\\) means \\(13\\) or fewer, so the greatest total is \\(13 + 10 = 23\\).",
        "misconceptionId": "G8-ATLEAST:d6-D"
      }
    ],
    "backward": "Earlier in this chapter a statement puzzle and a greatest-total bound were each met; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers deduction and bounds.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ATLEAST:d6-B",
        "description": "Chose \\(25\\)",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Took the words of B as true, so A scored at least \\(14\\) and could score \\(15\\), and \\(15 + 10 = 25\\).",
        "remediation": "But B is the only liar, so A scored at most \\(13\\) and \\(13 + 10 = 23\\)."
      },
      {
        "misconceptionId": "G8-OVERLAP:d6-C",
        "description": "Chose \\(30\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Used the top score for both, \\(15 + 15 = 30\\), and skipped the deduction.",
        "remediation": "Finding that B is the liar limits A to at most \\(13\\) and B to at most \\(10\\), so the greatest total is \\(23\\)."
      },
      {
        "misconceptionId": "G8-ATLEAST:d6-D",
        "description": "Chose \\(24\\)",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Read the opposite of at least \\(14\\) as at most \\(14\\), so \\(14 + 10 = 24\\).",
        "remediation": "Not at least \\(14\\) means \\(13\\) or fewer, so the greatest total is \\(13 + 10 = 23\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Statement puzzles",
    "question": "A pattern starts at \\(3\\) and adds the same whole number each time. A, B, C and D are each a truth-teller or a liar. What is the 10th term of the pattern? Given: A says: The 4th term is \\(12\\). Given: B says: The 4th term is \\(15\\). Given: C says: A and B are different kinds. Given: D says: A and I are both liars.",
    "options": [
      {
        "text": "\\(33\\)",
        "correct": false,
        "feedback": "Chose \\(33\\). Counted ten differences from the first term, \\(3 + 10 × 3\\), instead of nine. The 10th term is nine differences after the first term, so \\(3 + 9 × 3\\) is \\(30\\).",
        "misconceptionId": "G8-COUNT:d7-A"
      },
      {
        "text": "\\(30\\)",
        "correct": true,
        "feedback": "Correct. D cannot be a truth-teller, because D would then be a liar, so D lies, and A is not a liar, so A is a truth-teller. A's claim says the first term \\(3\\) and three differences make \\(12\\), so each difference is \\(3\\). The 10th term is \\(3 + 9 × 3\\), which is \\(30\\)."
      },
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). Counted only eight differences from the first term, \\(3 + 8 × 3\\). The 10th term is nine differences after the first term, so \\(3 + 9 × 3\\) is \\(30\\).",
        "misconceptionId": "G8-COUNT:d7-C"
      },
      {
        "text": "\\(39\\)",
        "correct": false,
        "feedback": "Chose \\(39\\). Believed B's claim, which gives a difference of \\(4\\) and \\(3 + 9 × 4\\), which is \\(39\\). But D must lie, so A tells the truth, and A's claim gives a difference of \\(3\\), so B lies.",
        "misconceptionId": "G8-COUNTEREX:d7-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers knights and knaves.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d7-A",
        "description": "Chose \\(33\\)",
        "rootCause": "Counting Off-By-One — Counted ten differences from the first term, \\(3 + 10 × 3\\), instead of nine.",
        "remediation": "The 10th term is nine differences after the first term, so \\(3 + 9 × 3\\) is \\(30\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d7-C",
        "description": "Chose \\(27\\)",
        "rootCause": "Counting Off-By-One — Counted only eight differences from the first term, \\(3 + 8 × 3\\).",
        "remediation": "The 10th term is nine differences after the first term, so \\(3 + 9 × 3\\) is \\(30\\)."
      },
      {
        "misconceptionId": "G8-COUNTEREX:d7-D",
        "description": "Chose \\(39\\)",
        "rootCause": "Claim Accepted Without Checking It — Believed B's claim, which gives a difference of \\(4\\) and \\(3 + 9 × 4\\), which is \\(39\\).",
        "remediation": "But D must lie, so A tells the truth, and A's claim gives a difference of \\(3\\), so B lies."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "question": "In the pattern shown, the gaps grow by \\(2\\) each time. For its first \\(8\\) terms, which ONE statement is always true? Terms: \\(2\\), \\(5\\), \\(10\\)",
    "options": [
      {
        "text": "If a term is even, then it is a multiple of \\(4\\)",
        "correct": false,
        "feedback": "Chose If a term is even, then it is a multiple of \\(4\\). Took every even number to be a multiple of \\(4\\); the term \\(2\\) is even and is not a multiple of \\(4\\), so the statement fails.",
        "misconceptionId": "G8-COUNTEREX:d8-A"
      },
      {
        "text": "If a term is odd, then it is a multiple of \\(5\\)",
        "correct": false,
        "feedback": "Chose If a term is odd, then it is a multiple of \\(5\\). Tested \\(5\\), an odd term that is a multiple of \\(5\\), and accepted the statement; the term \\(17\\) is odd and is not a multiple of \\(5\\), which breaks it.",
        "misconceptionId": "G8-ALWAYSTRUE:d8-B"
      },
      {
        "text": "If a term is greater than \\(20\\), then it is even",
        "correct": false,
        "feedback": "Chose If a term is greater than \\(20\\), then it is even. Tested \\(26\\) and \\(50\\), which are greater than \\(20\\) and even, and accepted the statement; the term \\(37\\) is greater than \\(20\\) and odd, which breaks it.",
        "misconceptionId": "G8-ALWAYSTRUE:d8-C"
      },
      {
        "text": "If a term is even, then it leaves remainder \\(2\\) on division by \\(4\\)",
        "correct": true,
        "feedback": "Correct. The gaps are \\(3\\), \\(5\\), \\(7\\), \\(9\\), \\(11\\), \\(13\\) and \\(15\\), so the terms are \\(2\\), \\(5\\), \\(10\\), \\(17\\), \\(26\\), \\(37\\), \\(50\\) and \\(65\\). The even terms \\(2\\), \\(10\\), \\(26\\) and \\(50\\) each leave remainder \\(2\\) on division by \\(4\\), so no term breaks the statement."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers deciding which statement about the terms of a pattern is always true.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNTEREX:d8-A",
        "description": "Chose If a term is even, then it is a multiple of \\(4\\)",
        "rootCause": "Claim Accepted Without Checking It — Took every even number to be a multiple of \\(4\\); the term \\(2\\) is even and is not a multiple of \\(4\\), so the statement fails.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G8-ALWAYSTRUE:d8-B",
        "description": "Chose If a term is odd, then it is a multiple of \\(5\\)",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Tested \\(5\\), an odd term that is a multiple of \\(5\\), and accepted the statement; the term \\(17\\) is odd and is not a multiple of \\(5\\), which breaks it.",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G8-ALWAYSTRUE:d8-C",
        "description": "Chose If a term is greater than \\(20\\), then it is even",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Tested \\(26\\) and \\(50\\), which are greater than \\(20\\) and even, and accepted the statement; the term \\(37\\) is greater than \\(20\\) and odd, which breaks it.",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "question": "Five teams play each other once. A win scores three points, a draw one point and a loss none. A team goes through if at most one team has more points than it. What is the fewest points that guarantees a team goes through?",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Took two wins and a draw, \\(7\\) points, as enough. Two teams can each win three games and lose one, \\(9\\) points each, and a team on \\(7\\) points is then third, so \\(7\\) does not guarantee a place.",
        "misconceptionId": "G8-OTHER:d9-A"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Read \"at most one team has more\" as \"no team has more\", which asks for a sure first place. A team on \\(8\\) points can be second and still goes through, so \\(8\\) is enough.",
        "misconceptionId": "G8-WRONGQ:d9-B"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Took three wins, \\(9\\) points, as the least that is safe. A team on \\(8\\) points has \\(2\\) wins and \\(2\\) draws and no loss, and two teams above it would each need \\(3\\) wins, which cannot happen, so \\(8\\) is already enough.",
        "misconceptionId": "G8-BOUNDS:d9-C"
      },
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. A team on \\(7\\) points can be third behind two teams on \\(9\\), so \\(7\\) is not enough. A team on \\(8\\) points has \\(2\\) wins and \\(2\\) draws and no loss. A team above it needs \\(9\\) points, which takes \\(3\\) wins. Of two such teams, one did not beat the other, so its \\(3\\) wins are against the other three teams, including the team on \\(8\\) points, which has no loss. That cannot happen, so \\(8\\) is the fewest."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the fewest points that guarantee a place.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d9-A",
        "description": "Chose \\(7\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Took two wins and a draw, \\(7\\) points, as enough.",
        "remediation": "Two teams can each win three games and lose one, \\(9\\) points each, and a team on \\(7\\) points is then third, so \\(7\\) does not guarantee a place."
      },
      {
        "misconceptionId": "G8-WRONGQ:d9-B",
        "description": "Chose \\(10\\)",
        "rootCause": "Wrong Value Reported — Read \"at most one team has more\" as \"no team has more\", which asks for a sure first place.",
        "remediation": "A team on \\(8\\) points can be second and still goes through, so \\(8\\) is enough."
      },
      {
        "misconceptionId": "G8-BOUNDS:d9-C",
        "description": "Chose \\(9\\)",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Took three wins, \\(9\\) points, as the least that is safe.",
        "remediation": "A team on \\(8\\) points has \\(2\\) wins and \\(2\\) draws and no loss, and two teams above it would each need \\(3\\) wins, which cannot happen, so \\(8\\) is already enough."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "question": "A win scores \\(3\\) points and a draw \\(1\\) point. The points of teams A to F follow a pattern in which the gaps between neighbouring teams rise by the same amount. How many points does team F score? Table: Team, Wins, Draws | A, \\(1\\), \\(2\\) | B, \\(1\\), \\(4\\) | C, \\(3\\), \\(6\\) | D, \\(7\\), \\(8\\)",
    "options": [
      {
        "text": "\\(33\\)",
        "correct": false,
        "feedback": "Chose \\(33\\). Added the wins and the draws as one point each, giving \\(3\\), \\(5\\), \\(9\\), \\(15\\) and \\(33\\) for team F. Each win scores \\(3\\) points, so the points are \\(5\\), \\(7\\), \\(15\\), \\(29\\) and team F has \\(75\\).",
        "misconceptionId": "G8-OTHER:d10-A"
      },
      {
        "text": "\\(63\\)",
        "correct": false,
        "feedback": "Chose \\(63\\). Counted \\(3\\) points for a win and none for a draw, so the points were \\(3\\), \\(3\\), \\(9\\), \\(21\\) and the pattern reached \\(63\\) for team F. A draw scores \\(1\\) point, so the points are \\(5\\), \\(7\\), \\(15\\), \\(29\\) and team F has \\(75\\).",
        "misconceptionId": "G8-COMPLEMENT:d10-B"
      },
      {
        "text": "\\(75\\)",
        "correct": true,
        "feedback": "Correct. Each win is \\(3\\) points and each draw \\(1\\) point, so A has \\(5\\), B has \\(7\\), C has \\(15\\) and D has \\(29\\) (for D, \\(3 × 7 + 8\\), which is \\(29\\)). The gaps \\(2\\), \\(8\\), \\(14\\) rise by \\(6\\), so the next gaps are \\(20\\) and \\(26\\), which gives E \\(49\\) and F \\(75\\) (\\(49 + 26\\), which is \\(75\\))."
      },
      {
        "text": "\\(57\\)",
        "correct": false,
        "feedback": "Chose \\(57\\). Scored \\(1\\) point for a win and \\(3\\) points for a draw, giving \\(7\\), \\(13\\), \\(21\\), \\(31\\) and \\(57\\) for team F. A win scores \\(3\\) and a draw \\(1\\), so the points are \\(5\\), \\(7\\), \\(15\\), \\(29\\) and team F has \\(75\\).",
        "misconceptionId": "G8-OTHER:d10-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a constant second difference.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d10-A",
        "description": "Chose \\(33\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Added the wins and the draws as one point each, giving \\(3\\), \\(5\\), \\(9\\), \\(15\\) and \\(33\\) for team F.",
        "remediation": "Each win scores \\(3\\) points, so the points are \\(5\\), \\(7\\), \\(15\\), \\(29\\) and team F has \\(75\\)."
      },
      {
        "misconceptionId": "G8-COMPLEMENT:d10-B",
        "description": "Chose \\(63\\)",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Counted \\(3\\) points for a win and none for a draw, so the points were \\(3\\), \\(3\\), \\(9\\), \\(21\\) and the pattern reached \\(63\\) for team F.",
        "remediation": "A draw scores \\(1\\) point, so the points are \\(5\\), \\(7\\), \\(15\\), \\(29\\) and team F has \\(75\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d10-D",
        "description": "Chose \\(57\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Scored \\(1\\) point for a win and \\(3\\) points for a draw, giving \\(7\\), \\(13\\), \\(21\\), \\(31\\) and \\(57\\) for team F.",
        "remediation": "A win scores \\(3\\) and a draw \\(1\\), so the points are \\(5\\), \\(7\\), \\(15\\), \\(29\\) and team F has \\(75\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "question": "Five players score different positive whole numbers of points, and the five scores add up to \\(160\\). Use the clues to find the greatest score that A can have. Given: C scored less than A. Given: B scored more than A. Given: D scored less than C. Given: E scored less than D.",
    "options": [
      {
        "text": "\\(76\\)",
        "correct": true,
        "feedback": "Correct. B scored more than A, and C, D and E are below A in that order. The lowest three scores are \\(3\\), \\(2\\) and \\(1\\), which add to \\(6\\), and B is at least \\(1\\) more than A. So twice A plus \\(1\\) plus \\(6\\) is at most \\(160\\), which gives A at most \\(76\\)."
      },
      {
        "text": "\\(150\\)",
        "correct": false,
        "feedback": "Chose \\(150\\). Treated A as the winner, so the other four scored \\(1\\), \\(2\\), \\(3\\) and \\(4\\), giving \\(160 − 10\\), which is \\(150\\), for A. The clues say B scored more than A, so B takes a place above A.",
        "misconceptionId": "G8-CLUEREV:d11-B"
      },
      {
        "text": "\\(77\\)",
        "correct": false,
        "feedback": "Chose \\(77\\). Let B score the same as A, so twice A plus \\(6\\) makes \\(160\\) and A is \\(77\\). The clues say B scored MORE than A, so B is at least \\(A + 1\\), and A is at most \\(76\\).",
        "misconceptionId": "G8-DOUBLE:d11-C"
      },
      {
        "text": "\\(78\\)",
        "correct": false,
        "feedback": "Chose \\(78\\). Let the three lowest scores be \\(0\\), \\(1\\) and \\(2\\), which add to \\(3\\), so twice A plus \\(1\\) plus \\(3\\) makes \\(160\\) and A is \\(78\\). Scores are positive whole numbers, so the lowest three are \\(1\\), \\(2\\) and \\(3\\) and A is at most \\(76\\).",
        "misconceptionId": "G8-DOUBLE:d11-D"
      }
    ],
    "backward": "Stage 9 Chapter 4, reading a bound on a value; ordering players from comparisons and the greatest possible score are extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers extremal reasoning.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CLUEREV:d11-B",
        "description": "Chose \\(150\\)",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Treated A as the winner, so the other four scored \\(1\\), \\(2\\), \\(3\\) and \\(4\\), giving \\(160 − 10\\), which is \\(150\\), for A.",
        "remediation": "The clues say B scored more than A, so B takes a place above A."
      },
      {
        "misconceptionId": "G8-DOUBLE:d11-C",
        "description": "Chose \\(77\\)",
        "rootCause": "Number Counted Twice or Left Out — Let B score the same as A, so twice A plus \\(6\\) makes \\(160\\) and A is \\(77\\).",
        "remediation": "The clues say B scored MORE than A, so B is at least \\(A + 1\\), and A is at most \\(76\\)."
      },
      {
        "misconceptionId": "G8-DOUBLE:d11-D",
        "description": "Chose \\(78\\)",
        "rootCause": "Number Counted Twice or Left Out — Let the three lowest scores be \\(0\\), \\(1\\) and \\(2\\), which add to \\(3\\), so twice A plus \\(1\\) plus \\(3\\) makes \\(160\\) and A is \\(78\\).",
        "remediation": "Scores are positive whole numbers, so the lowest three are \\(1\\), \\(2\\) and \\(3\\) and A is at most \\(76\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis of deduction and patterns",
    "question": "Each term is the sum of the two before it. The first term is \\(6\\) and the 2nd is \\(9\\) or \\(10\\). B always tells the truth. Which statement is true? Given: A says: The 2nd term is \\(9\\). Given: B says: A is a liar.",
    "options": [
      {
        "text": "The 3rd term is odd",
        "correct": false,
        "feedback": "Chose The 3rd term is odd. Believed A and used the 2nd term \\(9\\), which makes the 3rd term \\(6 + 9 = 15\\). B tells the truth, so the 2nd term is \\(10\\) and the 3rd term is \\(6 + 10 = 16\\), which is even.",
        "misconceptionId": "G8-PARITY:d12-A"
      },
      {
        "text": "The 30th term is even",
        "correct": true,
        "feedback": "Correct. B tells the truth, so A is a liar and the 2nd term is \\(10\\). Both starting terms are even and the sum of two even numbers is even, so every term is even, including the 30th."
      },
      {
        "text": "The 30th term is odd",
        "correct": false,
        "feedback": "Chose The 30th term is odd. Believed A and used the 2nd term \\(9\\). B tells the truth, so A is a liar and the 2nd term is \\(10\\). Every term is then even, so the 30th term is even.",
        "misconceptionId": "G8-PARITY:d12-C"
      },
      {
        "text": "The terms alternate between even and odd",
        "correct": false,
        "feedback": "Chose The terms alternate between even and odd. Expected even and odd terms to take turns. With the 2nd term \\(10\\), the terms \\(6\\), \\(10\\), \\(16\\), \\(26\\) are all even, and adding two even numbers always gives an even number.",
        "misconceptionId": "G8-PARITY:d12-D"
      }
    ],
    "backward": "Earlier in this chapter a stated recurrence and a quantity that never changes were each met; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers invariants.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PARITY:d12-A",
        "description": "Chose The 3rd term is odd",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Believed A and used the 2nd term \\(9\\), which makes the 3rd term \\(6 + 9 = 15\\).",
        "remediation": "B tells the truth, so the 2nd term is \\(10\\) and the 3rd term is \\(6 + 10 = 16\\), which is even."
      },
      {
        "misconceptionId": "G8-PARITY:d12-C",
        "description": "Chose The 30th term is odd",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Believed A and used the 2nd term \\(9\\).",
        "remediation": "B tells the truth, so A is a liar and the 2nd term is \\(10\\). Every term is then even, so the 30th term is even."
      },
      {
        "misconceptionId": "G8-PARITY:d12-D",
        "description": "Chose The terms alternate between even and odd",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Expected even and odd terms to take turns.",
        "remediation": "With the 2nd term \\(10\\), the terms \\(6\\), \\(10\\), \\(16\\), \\(26\\) are all even, and adding two even numbers always gives an even number."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Statement puzzles",
    "question": "Three pupils A, B and C hold the cards \\(6\\), \\(7\\) and \\(9\\), one each, as the clues say. What is the greatest number below \\(100\\) that is a multiple of B's card and leaves remainder \\(3\\) on division by \\(5\\)? Given: A does not hold the \\(7\\). Given: B does not hold the \\(7\\). Given: A does not hold the \\(6\\).",
    "options": [
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Found the least number that fits instead of the greatest. The multiples of \\(6\\) that leave remainder \\(3\\) on division by \\(5\\) are \\(18\\), \\(48\\) and \\(78\\), and the greatest below \\(100\\) is \\(78\\).",
        "misconceptionId": "G8-COMPARE:d13-A"
      },
      {
        "text": "\\(63\\)",
        "correct": false,
        "feedback": "Chose \\(63\\). Used the \\(9\\) card, which A holds, for B. The clues give A the \\(9\\) and B the \\(6\\), so the multiples of \\(6\\) with remainder \\(3\\) are \\(18\\), \\(48\\) and \\(78\\), and the greatest is \\(78\\).",
        "misconceptionId": "G8-CLUEREV:d13-B"
      },
      {
        "text": "\\(78\\)",
        "correct": true,
        "feedback": "Correct. Neither A nor B holds the \\(7\\), so C does, and A does not hold the \\(6\\), so A holds the \\(9\\) and B holds the \\(6\\). The multiples of \\(6\\) below \\(100\\) from the top are \\(96\\), \\(90\\), \\(84\\), \\(78\\), with remainders \\(1\\), \\(0\\), \\(4\\), \\(3\\), so the greatest is \\(78\\)."
      },
      {
        "text": "\\(98\\)",
        "correct": false,
        "feedback": "Chose \\(98\\). Read \"B does not hold the \\(7\\)\" as if B held the \\(7\\), and used \\(7\\). The clues put the \\(7\\) with C and the \\(6\\) with B, so the multiples of \\(6\\) with remainder \\(3\\) are \\(18\\), \\(48\\) and \\(78\\), and the greatest is \\(78\\).",
        "misconceptionId": "G8-CLUEREV:d13-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers an identity puzzle that fixes a number for an extremal search.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPARE:d13-A",
        "description": "Chose \\(18\\)",
        "rootCause": "Values Not Actually Compared — Found the least number that fits instead of the greatest.",
        "remediation": "The multiples of \\(6\\) that leave remainder \\(3\\) on division by \\(5\\) are \\(18\\), \\(48\\) and \\(78\\), and the greatest below \\(100\\) is \\(78\\)."
      },
      {
        "misconceptionId": "G8-CLUEREV:d13-B",
        "description": "Chose \\(63\\)",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Used the \\(9\\) card, which A holds, for B.",
        "remediation": "The clues give A the \\(9\\) and B the \\(6\\), so the multiples of \\(6\\) with remainder \\(3\\) are \\(18\\), \\(48\\) and \\(78\\), and the greatest is \\(78\\)."
      },
      {
        "misconceptionId": "G8-CLUEREV:d13-D",
        "description": "Chose \\(98\\)",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read \"B does not hold the \\(7\\)\" as if B held the \\(7\\), and used \\(7\\).",
        "remediation": "The clues put the \\(7\\) with C and the \\(6\\) with B, so the multiples of \\(6\\) with remainder \\(3\\) are \\(18\\), \\(48\\) and \\(78\\), and the greatest is \\(78\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "question": "A pattern starts at \\(1\\), and each term is twice the one before plus \\(1\\). Which term shows that the claim is false? Given: If a term is not \\(1\\), then it is a multiple of \\(3\\).",
    "options": [
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Picked a number that breaks the then part without checking that it is a term; the terms are \\(1\\), \\(3\\), \\(7\\), \\(15\\), \\(31\\), so \\(20\\) is not in the pattern and shows nothing about it.",
        "misconceptionId": "G8-INCOMPLETE:d14-A"
      },
      {
        "text": "\\(31\\)",
        "correct": true,
        "feedback": "Correct. The terms are \\(1\\), \\(3\\), \\(7\\), \\(15\\), \\(31\\), each twice the one before plus \\(1\\). \\(31\\) is not \\(1\\), and \\(31\\) is not a multiple of \\(3\\), since \\(3 × 10 = 30\\) and \\(3 × 11 = 33\\)."
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Took a term that fits the claim, since \\(15\\) is not \\(1\\) and is a multiple of \\(3\\) \\((3 × 5 = 15)\\); a term that agrees with the claim cannot show that it is false.",
        "misconceptionId": "G8-COUNTEREX:d14-C"
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). Picked the first term, which breaks the then part because \\(1\\) is not a multiple of \\(3\\), but \\(1\\) does not meet the if part, so it does not disprove the claim.",
        "misconceptionId": "G8-COUNTEREX:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a counterexample to a claim about a pattern.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d14-A",
        "description": "Chose \\(20\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Picked a number that breaks the then part without checking that it is a term; the terms are \\(1\\), \\(3\\), \\(7\\), \\(15\\), \\(31\\), so \\(20\\) is not in the pattern and shows nothing about it.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-COUNTEREX:d14-C",
        "description": "Chose \\(15\\)",
        "rootCause": "Claim Accepted Without Checking It — Took a term that fits the claim, since \\(15\\) is not \\(1\\) and is a multiple of \\(3\\) \\((3 × 5 = 15)\\); a term that agrees with the claim cannot show that it is false.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G8-COUNTEREX:d14-D",
        "description": "Chose \\(1\\)",
        "rootCause": "Claim Accepted Without Checking It — Picked the first term, which breaks the then part because \\(1\\) is not a multiple of \\(3\\), but \\(1\\) does not meet the if part, so it does not disprove the claim.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "question": "Four runners A, B, C and D finish a race with no ties, and D finished directly before A. Exactly one of the statements P, Q and R is true. Who finished second? Given: Statement P: A finished before B. Given: Statement Q: B finished before C. Given: Statement R: D finished before A.",
    "options": [
      {
        "text": "B",
        "correct": true,
        "feedback": "Correct. D finished directly before A, so R is true. Then P and Q are false: B finished before A, and C finished before B. The order is C, B, D, A, so B finished second."
      },
      {
        "text": "A",
        "correct": false,
        "feedback": "Chose A. Treated all three statements as true, which gives the order D, A, B, C. Only one statement is true, and R is already true because D finished directly before A, so P and Q are false.",
        "misconceptionId": "G8-COUNTEREX:d15-B"
      },
      {
        "text": "C",
        "correct": false,
        "feedback": "Chose C. Read statement Q the wrong way round, which let C be second. Q is false, so C finished before B, which makes C first and B second.",
        "misconceptionId": "G8-SWAP:d15-C"
      },
      {
        "text": "D",
        "correct": false,
        "feedback": "Chose D. Read \"directly before\" as \"before\", which let D be second. D finished directly before A, and A is last, so D is third.",
        "misconceptionId": "G8-CLUEREV:d15-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers ranking from comparisons.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNTEREX:d15-B",
        "description": "Chose A",
        "rootCause": "Claim Accepted Without Checking It — Treated all three statements as true, which gives the order D, A, B, C.",
        "remediation": "Only one statement is true, and R is already true because D finished directly before A, so P and Q are false."
      },
      {
        "misconceptionId": "G8-SWAP:d15-C",
        "description": "Chose C",
        "rootCause": "Values Swapped (Order Confused) — Read statement Q the wrong way round, which let C be second.",
        "remediation": "Q is false, so C finished before B, which makes C first and B second."
      },
      {
        "misconceptionId": "G8-CLUEREV:d15-D",
        "description": "Chose D",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read \"directly before\" as \"before\", which let D be second.",
        "remediation": "D finished directly before A, and A is last, so D is third."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "question": "A box was topped up with \\(60\\) stickers. Then a teacher took \\(1\\) sticker on day \\(1\\), \\(2\\) on day \\(2\\), and so on up to \\(24\\) on day \\(24\\), which left \\(135\\). How many stickers were in the box before the top-up?",
    "options": [
      {
        "text": "\\(675\\)",
        "correct": false,
        "feedback": "Chose \\(675\\). Left out the halving and took \\(24 × 25 = 600\\) as the stickers taken, so \\(135 + 600 − 60\\), which is \\(675\\). The stickers taken are \\(24 × 25 ÷ 2 = 300\\), and \\(135 + 300 − 60\\), which is \\(375\\).",
        "misconceptionId": "G8-INCOMPLETE:d16-A"
      },
      {
        "text": "\\(435\\)",
        "correct": false,
        "feedback": "Chose \\(435\\). Added back the \\(300\\) stickers taken, \\(135 + 300\\), which is \\(435\\), and stopped there. That is the number after the top-up, so the top-up of \\(60\\) must be taken off: \\(435 − 60\\), which is \\(375\\).",
        "misconceptionId": "G8-WORKBACK:d16-B"
      },
      {
        "text": "\\(495\\)",
        "correct": false,
        "feedback": "Chose \\(495\\). Added the top-up on again, \\(435 + 60\\), which is \\(495\\), instead of taking it off. The top-up came before the taking, so undoing it takes it off: \\(435 − 60\\), which is \\(375\\).",
        "misconceptionId": "G8-WORKBACK:d16-C"
      },
      {
        "text": "\\(375\\)",
        "correct": true,
        "feedback": "Correct. Work backwards. The stickers taken in \\(24\\) days are \\(24 × 25 ÷ 2 = 300\\), so before the taking the box held \\(135 + 300\\), which is \\(435\\). That was after the top-up of \\(60\\), so before it the box held \\(435 − 60\\), which is \\(375\\)."
      }
    ],
    "backward": "Stage 9 Chapter 9 covers using the nth term to find the last number of a run; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers summing a run of numbers by pairing.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d16-A",
        "description": "Chose \\(675\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the halving and took \\(24 × 25 = 600\\) as the stickers taken, so \\(135 + 600 − 60\\), which is \\(675\\).",
        "remediation": "The stickers taken are \\(24 × 25 ÷ 2 = 300\\), and \\(135 + 300 − 60\\), which is \\(375\\)."
      },
      {
        "misconceptionId": "G8-WORKBACK:d16-B",
        "description": "Chose \\(435\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Added back the \\(300\\) stickers taken, \\(135 + 300\\), which is \\(435\\), and stopped there.",
        "remediation": "That is the number after the top-up, so the top-up of \\(60\\) must be taken off: \\(435 − 60\\), which is \\(375\\)."
      },
      {
        "misconceptionId": "G8-WORKBACK:d16-C",
        "description": "Chose \\(495\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Added the top-up on again, \\(435 + 60\\), which is \\(495\\), instead of taking it off.",
        "remediation": "The top-up came before the taking, so undoing it takes it off: \\(435 − 60\\), which is \\(375\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "question": "Piles A, B and C hold \\(5\\), \\(7\\) and \\(9\\) stones in some order. A move takes \\(2\\) stones from one pile and adds \\(1\\) stone to each other pile. Which statement about reaching A \\(5\\), B \\(9\\) and C \\(7\\) is true? Given: A holds fewer stones than B. Given: C holds more stones than B.",
    "options": [
      {
        "text": "It cannot be done, because B minus A always leaves remainder \\(2\\) on division by \\(3\\)",
        "correct": true,
        "feedback": "Correct. The clues give A \\(5\\), B \\(7\\) and C \\(9\\). A move takes \\(2\\) from one pile, which changes its remainder on division by \\(3\\) by \\(1\\), and each other pile gains \\(1\\), so every remainder goes up by \\(1\\) and B minus A keeps its remainder. It starts as \\(7 − 5\\), which is \\(2\\), but the target has \\(9 − 5\\), which is \\(4\\), which leaves remainder \\(1\\)."
      },
      {
        "text": "It can be done, because every pile can be made smaller by taking \\(2\\) stones from it",
        "correct": false,
        "feedback": "Chose It can be done, because every pile can be made smaller by taking \\(2\\) stones from it. Noticed that a pile with at least \\(2\\) stones can be made smaller, which is true, but that does not show the target can be reached. B minus A always leaves remainder \\(2\\) on division by \\(3\\), and at the target \\(9 − 5\\) leaves remainder \\(1\\).",
        "misconceptionId": "G8-ATLEAST:d17-B"
      },
      {
        "text": "It can be done, because the total stays \\(21\\) and \\(5 + 9 + 7\\) is \\(21\\)",
        "correct": false,
        "feedback": "Chose It can be done, because the total stays \\(21\\) and \\(5 + 9 + 7\\) is \\(21\\). Used the total, which stays \\(21\\) on every move, and \\(5 + 9 + 7\\), which is \\(21\\), but a matching total does not make the piles reachable. The clues give A \\(5\\), B \\(7\\) and C \\(9\\), and B minus A always leaves remainder \\(2\\) on division by \\(3\\), while \\(9 − 5\\) leaves remainder \\(1\\).",
        "misconceptionId": "G8-PROBTOTAL:d17-C"
      },
      {
        "text": "It cannot be done, because the total number of stones changes with every move",
        "correct": false,
        "feedback": "Chose It cannot be done, because the total number of stones changes with every move. Said the total changes with every move, but a move takes \\(2\\) stones and adds \\(2\\), so the total stays \\(21\\). The impossible target is explained by B minus A, which always leaves remainder \\(2\\) on division by \\(3\\).",
        "misconceptionId": "G8-PROBTOTAL:d17-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers invariant reasoning.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ATLEAST:d17-B",
        "description": "Chose It can be done, because every pile can be made smaller by taking \\(2\\) stones from it",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Noticed that a pile with at least \\(2\\) stones can be made smaller, which is true, but that does not show the target can be reached.",
        "remediation": "B minus A always leaves remainder \\(2\\) on division by \\(3\\), and at the target \\(9 − 5\\) leaves remainder \\(1\\)."
      },
      {
        "misconceptionId": "G8-PROBTOTAL:d17-C",
        "description": "Chose It can be done, because the total stays \\(21\\) and \\(5 + 9 + 7\\) is \\(21\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Used the total, which stays \\(21\\) on every move, and \\(5 + 9 + 7\\), which is \\(21\\), but a matching total does not make the piles reachable.",
        "remediation": "The clues give A \\(5\\), B \\(7\\) and C \\(9\\), and B minus A always leaves remainder \\(2\\) on division by \\(3\\), while \\(9 − 5\\) leaves remainder \\(1\\)."
      },
      {
        "misconceptionId": "G8-PROBTOTAL:d17-D",
        "description": "Chose It cannot be done, because the total number of stones changes with every move",
        "rootCause": "Probability Not Put Over All the Outcomes — Said the total changes with every move, but a move takes \\(2\\) stones and adds \\(2\\), so the total stays \\(21\\).",
        "remediation": "The impossible target is explained by B minus A, which always leaves remainder \\(2\\) on division by \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis of deduction and patterns",
    "question": "Four teams played each other once. A win scores \\(3\\) points and a draw \\(1\\). Which if-then claim is true for every team in the table? Table: Team, Won, Drawn, Lost | A, \\(2\\), \\(1\\), \\(0\\) | B, \\(1\\), \\(1\\), \\(1\\) | C, \\(0\\), \\(1\\), \\(2\\) | D, \\(0\\), \\(3\\), \\(0\\)",
    "options": [
      {
        "text": "If a team has at least \\(3\\) points, then it has won at least \\(1\\) game",
        "correct": false,
        "feedback": "Chose If a team has at least \\(3\\) points, then it has won at least \\(1\\) game. Used the converse, which swaps the two parts. Team D has \\(3\\) points but no win, because it drew \\(3\\) games, so the claim fails for team D.",
        "misconceptionId": "G8-SWAP:d18-A"
      },
      {
        "text": "If a team has drawn at least \\(1\\) game, then it has fewer than \\(4\\) points",
        "correct": false,
        "feedback": "Chose If a team has drawn at least \\(1\\) game, then it has fewer than \\(4\\) points. Tested the claim on the teams that drew but compared with the wrong total. Team A drew a game and has \\(3 × 2 + 1 = 7\\) points, which is not fewer than \\(4\\), so the claim fails for team A.",
        "misconceptionId": "G8-COMPARE:d18-B"
      },
      {
        "text": "If a team has lost at least \\(1\\) game, then it has fewer than \\(4\\) points",
        "correct": false,
        "feedback": "Chose If a team has lost at least \\(1\\) game, then it has fewer than \\(4\\) points. Took a team that lost to have few points. Team B lost a game and has \\(3 × 1 + 1 = 4\\) points, which is not fewer than \\(4\\), so the claim fails for team B.",
        "misconceptionId": "G8-ATLEAST:d18-C"
      },
      {
        "text": "If a team has won at least \\(1\\) game, then it has at least \\(3\\) points",
        "correct": true,
        "feedback": "Correct. Points are \\(3\\) for each win plus \\(1\\) for each draw: team A has \\(7\\), team B has \\(4\\), team C has \\(1\\) and team D has \\(3\\). The teams that won at least \\(1\\) game are A and B, with \\(7\\) and \\(4\\) points, both at least \\(3\\), so the claim holds for every team."
      }
    ],
    "backward": "Earlier in this chapter a results table with points and an if-then claim and its converse were each met; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers conditional claims.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SWAP:d18-A",
        "description": "Chose If a team has at least \\(3\\) points, then it has won at least \\(1\\) game",
        "rootCause": "Values Swapped (Order Confused) — Used the converse, which swaps the two parts.",
        "remediation": "Team D has \\(3\\) points but no win, because it drew \\(3\\) games, so the claim fails for team D."
      },
      {
        "misconceptionId": "G8-COMPARE:d18-B",
        "description": "Chose If a team has drawn at least \\(1\\) game, then it has fewer than \\(4\\) points",
        "rootCause": "Values Not Actually Compared — Tested the claim on the teams that drew but compared with the wrong total.",
        "remediation": "Team A drew a game and has \\(3 × 2 + 1 = 7\\) points, which is not fewer than \\(4\\), so the claim fails for team A."
      },
      {
        "misconceptionId": "G8-ATLEAST:d18-C",
        "description": "Chose If a team has lost at least \\(1\\) game, then it has fewer than \\(4\\) points",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Took a team that lost to have few points.",
        "remediation": "Team B lost a game and has \\(3 × 1 + 1 = 4\\) points, which is not fewer than \\(4\\), so the claim fails for team B."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Statement puzzles",
    "question": "Four people each say something about the others. Here is a worked attempt to test the case that A tells the truth. Which line contains the first mistake? Given: A says: C is a liar. Given: B says: A and D are the same kind. Given: C says: A and B are different kinds. Given: D says: A and C are the same kind. Line \\(1\\): Suppose A is a truth-teller. Then C is a liar, because A says so. Line \\(2\\): D says A and C are the same kind, but A and C are different kinds, so D is a truth-teller. Line \\(3\\): D is a truth-teller, so A and D are the same kind, so B is a truth-teller. Line \\(4\\): C is a liar and says A and B are different kinds, which is false because A and B are both truth-tellers, so no clash appears.",
    "options": [
      {
        "text": "Line \\(1\\) (Suppose A is a truth-teller. Then C is a liar, because A says so)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (Suppose A is a truth-teller. Then C is a liar, because A says so). Marked Line \\(1\\) because it starts from a supposition about the first speaker. A supposition is a case to test, and Line \\(1\\) draws the right conclusion from it, since A says C is a liar. The first wrong line is Line \\(2\\).",
        "misconceptionId": "G8-CASEWORK:d19-A"
      },
      {
        "text": "Line \\(2\\) (D says A and C are the same kind, but A and C are different kinds, so D is a truth-teller)",
        "correct": true,
        "feedback": "Correct. A is a truth-teller and C is a liar, so they are different kinds, and D's statement \"A and C are the same kind\" is false. A speaker whose statement is false is a liar, so D is a liar. Line \\(2\\) calls D a truth-teller, and Lines \\(3\\) and \\(4\\) follow from Line \\(2\\)."
      },
      {
        "text": "Line \\(3\\) (D is a truth-teller, so A and D are the same kind, so B is a truth-teller)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (D is a truth-teller, so A and D are the same kind, so B is a truth-teller). Placed the mistake one line late because Line \\(3\\) follows naturally from Line \\(2\\). Given that D is a truth-teller, B's statement is true and B is a truth-teller, which is correct reasoning. The error is in Line \\(2\\).",
        "misconceptionId": "G8-COUNTEREX:d19-C"
      },
      {
        "text": "Line \\(4\\) (C is a liar and says A and B are different kinds, which is false because A and B are both truth-tellers, so no clash appears)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (C is a liar and says A and B are different kinds, which is false because A and B are both truth-tellers, so no clash appears). Blamed the last line because it ends with \"no clash appears\", which sounds too easy. Line \\(4\\) follows correctly from Line \\(3\\), and the error came earlier, at Line \\(2\\).",
        "misconceptionId": "G8-REPEATRULE:d19-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers finding the first mistake in a worked knights-and-knaves deduction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CASEWORK:d19-A",
        "description": "Chose Line \\(1\\) (Suppose A is a truth-teller. Then C is a liar, because A says so)",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Then C is a liar, because A says so).",
        "remediation": "Marked Line \\(1\\) because it starts from a supposition about the first speaker. A supposition is a case to test, and Line \\(1\\) draws the right conclusion from it, since A says C is a liar. The first wrong line is Line \\(2\\)."
      },
      {
        "misconceptionId": "G8-COUNTEREX:d19-C",
        "description": "Chose Line \\(3\\) (D is a truth-teller, so A and D are the same kind, so B is a truth-teller)",
        "rootCause": "Claim Accepted Without Checking It — Placed the mistake one line late because Line \\(3\\) follows naturally from Line \\(2\\).",
        "remediation": "Given that D is a truth-teller, B's statement is true and B is a truth-teller, which is correct reasoning. The error is in Line \\(2\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:d19-D",
        "description": "Chose Line \\(4\\) (C is a liar and says A and B are different kinds, which is false because A and B are both truth-tellers, so no clash appears)",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Blamed the last line because it ends with \"no clash appears\", which sounds too easy.",
        "remediation": "Line \\(4\\) follows correctly from Line \\(3\\), and the error came earlier, at Line \\(2\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "question": "Four runners A, B, C and D finish a race with no ties, and four facts are given. Who finished second? Given: If A finished ahead of B, then C finished first. Given: C did not finish first. Given: C finished ahead of B. Given: D finished ahead of A.",
    "options": [
      {
        "text": "A",
        "correct": false,
        "feedback": "Chose A. Gave the runner at the end of the chain of comparisons; the order is D, C, B, A, so A finished last.",
        "misconceptionId": "G8-ORDERMATTERS:d20-A"
      },
      {
        "text": "B",
        "correct": false,
        "feedback": "Chose B. Counted second place from the back of the order, which is third place; the order is D, C, B, A, so B finished third.",
        "misconceptionId": "G8-ORDERMATTERS:d20-B"
      },
      {
        "text": "C",
        "correct": true,
        "feedback": "Correct. Since C did not finish first, A did not finish ahead of B, so B finished ahead of A. With C ahead of B, D ahead of A and C not first, the order is D, C, B, A, and C is second."
      },
      {
        "text": "D",
        "correct": false,
        "feedback": "Chose D. Gave the winner; the order is D, C, B, A, so D finished first and the runner in second place is still to be found.",
        "misconceptionId": "G8-ORDERMATTERS:d20-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers using a contrapositive to place people in a ranking.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ORDERMATTERS:d20-A",
        "description": "Chose A",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Gave the runner at the end of the chain of comparisons; the order is D, C, B, A, so A finished last.",
        "remediation": "Read whether order matters. If AB and BA are the same, count each pair once (divide ordered counts by 2). If order matters, count both."
      },
      {
        "misconceptionId": "G8-ORDERMATTERS:d20-B",
        "description": "Chose B",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Counted second place from the back of the order, which is third place; the order is D, C, B, A, so B finished third.",
        "remediation": "Read whether order matters. If AB and BA are the same, count each pair once (divide ordered counts by 2). If order matters, count both."
      },
      {
        "misconceptionId": "G8-ORDERMATTERS:d20-D",
        "description": "Chose D",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Gave the winner; the order is D, C, B, A, so D finished first and the runner in second place is still to be found.",
        "remediation": "Read whether order matters. If AB and BA are the same, count each pair once (divide ordered counts by 2). If order matters, count both."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "question": "Three friends A, B and C each own one pet and wear one hat, and no two share a pet or a colour. A pupil works out who owns what. Which line contains the first mistake? Given: B wears the red hat. Given: The dog owner does not wear the red hat. Given: A does not own the fish. Given: The fish owner wears the green hat. Line \\(1\\): B wears red and the dog owner does not, so B does not own the dog. Line \\(2\\): A does not own the fish, so A owns the cat. Line \\(3\\): B does not own the dog and A owns the cat, so B owns the fish. Line \\(4\\): So C owns the dog.",
    "options": [
      {
        "text": "Line \\(1\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\). Doubted that B is not the dog owner, but the dog owner does not wear red and B wears red, so B does not own the dog and Line \\(1\\) is correct.",
        "misconceptionId": "G8-OTHER:d21-A"
      },
      {
        "text": "Line \\(2\\)",
        "correct": true,
        "feedback": "Correct. A does not own the fish, so A owns the cat or the dog, and nothing here says which. Line \\(2\\) picks the cat without a reason, so it is the first mistake."
      },
      {
        "text": "Line \\(3\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\). Saw that B owning the fish clashes with the fish owner wearing green, but Line \\(3\\) follows correctly from Lines \\(1\\) and \\(2\\). The clash comes from the unjustified Line \\(2\\).",
        "misconceptionId": "G8-OTHER:d21-C"
      },
      {
        "text": "Line \\(4\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\). Marked the last line because C owning the dog is wrong, but Line \\(4\\) follows from Lines \\(2\\) and \\(3\\). The first mistake is earlier, in Line \\(2\\).",
        "misconceptionId": "G8-STEP:d21-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers checking a worked grid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d21-A",
        "description": "Chose Line \\(1\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Doubted that B is not the dog owner, but the dog owner does not wear red and B wears red, so B does not own the dog and Line \\(1\\) is correct.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-OTHER:d21-C",
        "description": "Chose Line \\(3\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Saw that B owning the fish clashes with the fish owner wearing green, but Line \\(3\\) follows correctly from Lines \\(1\\) and \\(2\\).",
        "remediation": "The clash comes from the unjustified Line \\(2\\)."
      },
      {
        "misconceptionId": "G8-STEP:d21-D",
        "description": "Chose Line \\(4\\)",
        "rootCause": "Error Location Misidentified — Marked the last line because C owning the dog is wrong, but Line \\(4\\) follows from Lines \\(2\\) and \\(3\\).",
        "remediation": "The first mistake is earlier, in Line \\(2\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "question": "Each term is the sum of the two before it. Exactly one of A and B is a truth-teller, and the 6th term is even. Which term is the first counterexample to the claim that no term is a multiple of \\(7\\)? Given: The first term is \\(3\\). Given: A says: The 2nd term is \\(5\\). Given: B says: The 2nd term is \\(8\\).",
    "options": [
      {
        "text": "\\(21\\)",
        "correct": true,
        "feedback": "Correct. If A tells the truth the terms are \\(3\\), \\(5\\), \\(8\\), \\(13\\), \\(21\\), \\(34\\) and the 6th term, \\(34\\), is even. If B tells the truth the terms are \\(3\\), \\(8\\), \\(11\\), \\(19\\), \\(30\\), \\(49\\) and the 6th term, \\(49\\), is odd, so B is a liar. So the terms are \\(3\\), \\(5\\), \\(8\\), \\(13\\), \\(21\\), and none of \\(3\\), \\(5\\), \\(8\\), \\(13\\) is a multiple of \\(7\\), but \\(21 = 3 × 7\\), so \\(21\\) is the first counterexample."
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Gave \\(13\\), the last term that agrees with the claim, instead of the first term that breaks it. A counterexample must be a multiple of \\(7\\), and the next term, \\(8 + 13\\), which is \\(21\\), is.",
        "misconceptionId": "G8-WRONGOP:d22-B"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Gave the position of the term in the list, the 5th, instead of its value. The term that breaks the claim is \\(8 + 13\\), which is \\(21\\).",
        "misconceptionId": "G8-WRONGOP:d22-C"
      },
      {
        "text": "\\(49\\)",
        "correct": false,
        "feedback": "Chose \\(49\\). Took B as the truth-teller and listed \\(3\\), \\(8\\), \\(11\\), \\(19\\), \\(30\\), \\(49\\), finding the multiple \\(49\\). Then the 6th term is odd, which is not allowed, so B is a liar and the first multiple of \\(7\\) is \\(21\\).",
        "misconceptionId": "G8-REPEATRULE:d22-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a stated recurrence, a statement puzzle and testing a claim with a counterexample.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:d22-B",
        "description": "Chose \\(13\\)",
        "rootCause": "Wrong Operation Substituted — Gave \\(13\\), the last term that agrees with the claim, instead of the first term that breaks it.",
        "remediation": "A counterexample must be a multiple of \\(7\\), and the next term, \\(8 + 13\\), which is \\(21\\), is."
      },
      {
        "misconceptionId": "G8-WRONGOP:d22-C",
        "description": "Chose \\(5\\)",
        "rootCause": "Wrong Operation Substituted — Gave the position of the term in the list, the 5th, instead of its value.",
        "remediation": "The term that breaks the claim is \\(8 + 13\\), which is \\(21\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:d22-D",
        "description": "Chose \\(49\\)",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Took B as the truth-teller and listed \\(3\\), \\(8\\), \\(11\\), \\(19\\), \\(30\\), \\(49\\), finding the multiple \\(49\\).",
        "remediation": "Then the 6th term is odd, which is not allowed, so B is a liar and the first multiple of \\(7\\) is \\(21\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "question": "A bag holds \\(6\\) red, \\(5\\) blue and \\(1\\) green counter. A learner argues about how many counters must be taken to be sure of three of one colour. Which line contains the first mistake? Line \\(1\\): The worst case takes as many counters as possible without three of one colour. Line \\(2\\): That is \\(2\\) red, \\(2\\) blue and \\(2\\) green, which is \\(6\\) counters. Line \\(3\\): Taking one more counter must then give three of one colour. Line \\(4\\): So the fewest counters that guarantee it is \\(7\\).",
    "options": [
      {
        "text": "Line \\(1\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\). Marked the plan in Line \\(1\\) as wrong, but it is sound: the worst case does take as many counters as possible without three of one colour. The first mistake is Line \\(2\\).",
        "misconceptionId": "G8-CASEWORK:d23-A"
      },
      {
        "text": "Line \\(3\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\). Marked Line \\(3\\) as wrong, but it follows from Line \\(2\\): after the worst case, one more counter must give three of one colour. The first mistake was made earlier, in Line \\(2\\).",
        "misconceptionId": "G8-CASEWORK:d23-B"
      },
      {
        "text": "Line \\(2\\)",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) is the first false line: the bag has only \\(1\\) green counter, so the worst case is \\(2\\) red, \\(2\\) blue and \\(1\\) green, which is \\(5\\) counters, not \\(6\\). One more gives \\(6\\), so the answer is \\(6\\), not \\(7\\)."
      },
      {
        "text": "Line \\(4\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\). Marked Line \\(4\\) as wrong, but \\(6 + 1\\), which is \\(7\\), follows correctly from Line \\(2\\). The count of \\(6\\) in Line \\(2\\) is the first mistake, because there is only \\(1\\) green counter.",
        "misconceptionId": "G8-STEP:d23-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers checking an extremal argument line by line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CASEWORK:d23-A",
        "description": "Chose Line \\(1\\)",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Marked the plan in Line \\(1\\) as wrong, but it is sound: the worst case does take as many counters as possible without three of one colour.",
        "remediation": "The first mistake is Line \\(2\\)."
      },
      {
        "misconceptionId": "G8-CASEWORK:d23-B",
        "description": "Chose Line \\(3\\)",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Marked Line \\(3\\) as wrong, but it follows from Line \\(2\\): after the worst case, one more counter must give three of one colour.",
        "remediation": "The first mistake was made earlier, in Line \\(2\\)."
      },
      {
        "misconceptionId": "G8-STEP:d23-D",
        "description": "Chose Line \\(4\\)",
        "rootCause": "Error Location Misidentified — Marked Line \\(4\\) as wrong, but \\(6 + 1\\), which is \\(7\\), follows correctly from Line \\(2\\).",
        "remediation": "The count of \\(6\\) in Line \\(2\\) is the first mistake, because there is only \\(1\\) green counter."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis of deduction and patterns",
    "question": "Four teams play each other once. A win scores \\(5\\) points, a draw \\(1\\) and a loss \\(0\\). What is the least total that makes a team certain to have more points than at least two other teams?",
    "options": [
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Counted two wins as enough, \\(2 × 5 = 10\\). Teams can tie on \\(10\\) points, and a tie is not more points, so \\(10\\) is not certain. The least total that is certain is \\(11\\).",
        "misconceptionId": "G8-COUNT:d24-A"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Asked for more points than all three other teams, which takes three wins, \\(3 × 5 = 15\\). The question needs more points than only two teams, and \\(11\\) is enough.",
        "misconceptionId": "G8-INCOMPLETE:d24-B"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Let a tie count as having more points, and the least total then drops to \\(7\\). The question asks for more points, so ties do not count, and the least total is \\(11\\).",
        "misconceptionId": "G8-COMPARE:d24-C"
      },
      {
        "text": "\\(11\\)",
        "correct": true,
        "feedback": "Correct. Two wins and a loss give \\(10\\) points, but three teams can win in a circle, A beats B and D, B beats C and D, C beats A and D, and all three finish on \\(10\\) with only D below. So \\(10\\) fails, and lower totals fail too. Two wins and a draw give \\(11\\): the two teams beaten each lost a game, so each has at most \\(10\\), below \\(11\\). The least total is \\(11\\)."
      }
    ],
    "backward": "Earlier in this chapter round-robin results and a least-total bound were each met; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers extremal reasoning.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d24-A",
        "description": "Chose \\(10\\)",
        "rootCause": "Counting Off-By-One — Counted two wins as enough, \\(2 × 5 = 10\\).",
        "remediation": "Teams can tie on \\(10\\) points, and a tie is not more points, so \\(10\\) is not certain. The least total that is certain is \\(11\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d24-B",
        "description": "Chose \\(15\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Asked for more points than all three other teams, which takes three wins, \\(3 × 5 = 15\\).",
        "remediation": "The question needs more points than only two teams, and \\(11\\) is enough."
      },
      {
        "misconceptionId": "G8-COMPARE:d24-C",
        "description": "Chose \\(7\\)",
        "rootCause": "Values Not Actually Compared — Let a tie count as having more points, and the least total then drops to \\(7\\).",
        "remediation": "The question asks for more points, so ties do not count, and the least total is \\(11\\)."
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
    "question": "Four people each say something about the others. Here is a worked attempt to test the case that C tells the truth. Which line contains the first mistake? Given: A says: C and D are different kinds. Given: B says: A and C are different kinds. Given: C says: B is a truth-teller. Given: D says: B and C are different kinds. Line \\(1\\): Suppose C is a truth-teller. Then B is a truth-teller, because C says so. Line \\(2\\): B says A and C are different kinds, so A is a liar. Line \\(3\\): D says B and C are different kinds, but B and C are both truth-tellers, so D is a liar. Line \\(4\\): A is a liar and says C and D are different kinds, so C and D are different kinds, and C is a truth-teller.",
    "options": [
      {
        "text": "Line \\(1\\) (Suppose C is a truth-teller. Then B is a truth-teller, because C says so)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (Suppose C is a truth-teller. Then B is a truth-teller, because C says so). Marked Line \\(1\\) because it starts from a supposition. A supposition is a case to test, and C says B is a truth-teller, so a truth-teller C gives a truth-teller B. Lines \\(1\\), \\(2\\) and \\(3\\) are right, and the first wrong line is Line \\(4\\).",
        "misconceptionId": "G8-CASEWORK:r1-A"
      },
      {
        "text": "Line \\(2\\) (B says A and C are different kinds, so A is a liar)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (B says A and C are different kinds, so A is a liar). Doubted Line \\(2\\) because B's statement mentions C, the speaker under test. B is a truth-teller by Line \\(1\\), so B's statement is true, and A and C differ in kind. C is a truth-teller, so A is a liar. The first wrong line is Line \\(4\\).",
        "misconceptionId": "G8-COUNTEREX:r1-B"
      },
      {
        "text": "Line \\(3\\) (D says B and C are different kinds, but B and C are both truth-tellers, so D is a liar)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (D says B and C are different kinds, but B and C are both truth-tellers, so D is a liar). Doubted Line \\(3\\) because D's statement is about two people already found. B and C are both truth-tellers, so \"B and C are different kinds\" is false, and D is a liar. Line \\(3\\) is right, and the first wrong line is Line \\(4\\).",
        "misconceptionId": "G8-COUNTEREX:r1-C"
      },
      {
        "text": "Line \\(4\\) (A is a liar and says C and D are different kinds, so C and D are different kinds, and C is a truth-teller)",
        "correct": true,
        "feedback": "Correct. A is a liar, so A's statement \"C and D are different kinds\" is false. Then C and D are the same kind, and since D is a liar, C is a liar. Line \\(4\\) reads a liar's statement as true. Lines \\(1\\), \\(2\\) and \\(3\\) are right."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked knights-and-knaves deduction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CASEWORK:r1-A",
        "description": "Chose Line \\(1\\) (Suppose C is a truth-teller. Then B is a truth-teller, because C says so)",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Then B is a truth-teller, because C says so).",
        "remediation": "Marked Line \\(1\\) because it starts from a supposition. A supposition is a case to test, and C says B is a truth-teller, so a truth-teller C gives a truth-teller B. Lines \\(1\\), \\(2\\) and \\(3\\) are right, and the first wrong line is Line \\(4\\)."
      },
      {
        "misconceptionId": "G8-COUNTEREX:r1-B",
        "description": "Chose Line \\(2\\) (B says A and C are different kinds, so A is a liar)",
        "rootCause": "Claim Accepted Without Checking It — Doubted Line \\(2\\) because B's statement mentions C, the speaker under test.",
        "remediation": "B is a truth-teller by Line \\(1\\), so B's statement is true, and A and C differ in kind. C is a truth-teller, so A is a liar. The first wrong line is Line \\(4\\)."
      },
      {
        "misconceptionId": "G8-COUNTEREX:r1-C",
        "description": "Chose Line \\(3\\) (D says B and C are different kinds, but B and C are both truth-tellers, so D is a liar)",
        "rootCause": "Claim Accepted Without Checking It — Doubted Line \\(3\\) because D's statement is about two people already found.",
        "remediation": "B and C are both truth-tellers, so \"B and C are different kinds\" is false, and D is a liar. Line \\(3\\) is right, and the first wrong line is Line \\(4\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "question": "Each statement is about the two-digit whole numbers whose digits add up to \\(9\\). Which ONE statement is always true?",
    "options": [
      {
        "text": "If such a number is not a multiple of \\(5\\), then it is not a multiple of \\(9\\)",
        "correct": false,
        "feedback": "Chose If such a number is not a multiple of \\(5\\), then it is not a multiple of \\(9\\). Negated both parts without swapping them, which gives the inverse; the number \\(18\\) breaks it, since \\(18\\) stays a multiple of \\(9\\) outside the multiples of \\(5\\).",
        "misconceptionId": "G8-OVERLAP:r2-A"
      },
      {
        "text": "If such a number is a multiple of \\(5\\), then it is a multiple of \\(9\\)",
        "correct": true,
        "feedback": "Correct. The numbers are \\(18\\), \\(27\\), \\(36\\), \\(45\\), \\(54\\), \\(63\\), \\(72\\), \\(81\\) and \\(90\\), and each is a multiple of \\(9\\). Of these, \\(45\\) and \\(90\\) are the multiples of \\(5\\), and both are multiples of \\(9\\), so no such number breaks the statement."
      },
      {
        "text": "If such a number is a multiple of \\(9\\), then it is odd",
        "correct": false,
        "feedback": "Chose If such a number is a multiple of \\(9\\), then it is odd. Tested \\(27\\) and \\(45\\), two odd multiples of \\(9\\), and accepted the statement; the even number \\(18\\) breaks it.",
        "misconceptionId": "G8-ALWAYSTRUE:r2-C"
      },
      {
        "text": "If such a number is a multiple of \\(9\\), then it is a multiple of \\(5\\)",
        "correct": false,
        "feedback": "Chose If such a number is a multiple of \\(9\\), then it is a multiple of \\(5\\). Reversed the two parts, which gives the converse, and took it for the same statement; the number \\(18\\) breaks it, being a multiple of \\(9\\) and not of \\(5\\).",
        "misconceptionId": "G8-CLUEREV:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding which statement about a list of numbers is always true.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:r2-A",
        "description": "Chose If such a number is not a multiple of \\(5\\), then it is not a multiple of \\(9\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Negated both parts without swapping them, which gives the inverse; the number \\(18\\) breaks it, since \\(18\\) stays a multiple of \\(9\\) outside the multiples of \\(5\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-ALWAYSTRUE:r2-C",
        "description": "Chose If such a number is a multiple of \\(9\\), then it is odd",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Tested \\(27\\) and \\(45\\), two odd multiples of \\(9\\), and accepted the statement; the even number \\(18\\) breaks it.",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G8-CLUEREV:r2-D",
        "description": "Chose If such a number is a multiple of \\(9\\), then it is a multiple of \\(5\\)",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Reversed the two parts, which gives the converse, and took it for the same statement; the number \\(18\\) breaks it, being a multiple of \\(9\\) and not of \\(5\\).",
        "remediation": "Use every clue, and read each comparison the right way round: \"A before B\" puts A first. Check the final answer against each clue."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "question": "Four books A, B, C and D stand in places \\(1\\) to \\(4\\) from the left of a shelf, one book in each place. A pupil works out the places. Which line contains the first mistake? Given: A is not in place \\(2\\). Given: B is not in place \\(2\\). Given: C is in place \\(3\\). Given: B is not next to D. Line \\(1\\): A and B are not in place \\(2\\) and C is in place \\(3\\), so D is in place \\(2\\). Line \\(2\\): That leaves places \\(1\\) and \\(4\\) for A and B. Line \\(3\\): B is not next to D, so B is somewhere before D. Line \\(4\\): So B is in place \\(1\\) and A is in place \\(4\\).",
    "options": [
      {
        "text": "Line \\(1\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\). Doubted that D must be in place \\(2\\), but A and B are not there and C is in place \\(3\\), so only D is left for place \\(2\\). Line \\(1\\) is correct.",
        "misconceptionId": "G8-PROBTOTAL:r3-A"
      },
      {
        "text": "Line \\(2\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\). Doubted that places \\(1\\) and \\(4\\) are left, but D has place \\(2\\) and C has place \\(3\\), so A and B share places \\(1\\) and \\(4\\). Line \\(2\\) is correct.",
        "misconceptionId": "G8-OTHER:r3-B"
      },
      {
        "text": "Line \\(3\\)",
        "correct": true,
        "feedback": "Correct. \"B is not next to D\" does not mean B is before D. With D in place \\(2\\), place \\(1\\) is next to D, so B must be in place \\(4\\), after D. Line \\(3\\) is the first mistake."
      },
      {
        "text": "Line \\(4\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\). Marked the last line because its answer is wrong, but Line \\(4\\) follows from Lines \\(2\\) and \\(3\\). The first mistake is earlier, in Line \\(3\\).",
        "misconceptionId": "G8-STEP:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked ordering, grid or table.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PROBTOTAL:r3-A",
        "description": "Chose Line \\(1\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Doubted that D must be in place \\(2\\), but A and B are not there and C is in place \\(3\\), so only D is left for place \\(2\\).",
        "remediation": "Line \\(1\\) is correct."
      },
      {
        "misconceptionId": "G8-OTHER:r3-B",
        "description": "Chose Line \\(2\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Doubted that places \\(1\\) and \\(4\\) are left, but D has place \\(2\\) and C has place \\(3\\), so A and B share places \\(1\\) and \\(4\\).",
        "remediation": "Line \\(2\\) is correct."
      },
      {
        "misconceptionId": "G8-STEP:r3-D",
        "description": "Chose Line \\(4\\)",
        "rootCause": "Error Location Misidentified — Marked the last line because its answer is wrong, but Line \\(4\\) follows from Lines \\(2\\) and \\(3\\).",
        "remediation": "The first mistake is earlier, in Line \\(3\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "question": "Each term is twice the one before it, plus \\(1\\). Only one of A and B tells the truth, and the 4th term is less than \\(35\\). Which is the first term that disproves the claim that no term is a multiple of \\(9\\)? Given: A says: The 1st term is \\(3\\). Given: B says: The 1st term is \\(4\\).",
    "options": [
      {
        "text": "\\(63\\)",
        "correct": true,
        "feedback": "Correct. If A tells the truth the 1st term is \\(3\\) and the 4th term is \\(31\\), which is less than \\(35\\). If B tells the truth the 1st term is \\(4\\) and the 4th term is \\(39\\), which is not less than \\(35\\), so B is a liar. The terms are \\(3\\), \\(7\\), \\(15\\), \\(31\\) and \\(63\\) (\\(2 × 31 + 1\\), which is \\(63\\)). None of \\(3\\), \\(7\\), \\(15\\) and \\(31\\) is a multiple of \\(9\\), but \\(63 = 7 × 9\\), so \\(63\\) is the first counterexample."
      },
      {
        "text": "\\(127\\)",
        "correct": false,
        "feedback": "Chose \\(127\\). Went one term past the first counterexample and gave the next term, \\(2 × 63 + 1\\), which is \\(127\\). The first term that is a multiple of \\(9\\) is \\(63\\), so \\(63\\) is the answer.",
        "misconceptionId": "G8-MULTIPLES:r4-B"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Added \\(1\\) to the term first and then doubled, \\(2 × (3 + 1) = 8\\) and \\(2 × (8 + 1) = 18\\), and gave \\(18\\). The rule is to double the term and then add \\(1\\), so \\(18\\) is not a term and the first multiple of \\(9\\) is \\(63\\).",
        "misconceptionId": "G8-MULTIPLES:r4-C"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Took B as the truth-teller, so the terms were \\(4\\), \\(9\\), and gave the multiple \\(9\\). Then the 4th term is \\(39\\), which is not less than \\(35\\), so B is a liar and the first multiple of \\(9\\) is \\(63\\).",
        "misconceptionId": "G8-MULTIPLES:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deducing a pattern from a statement puzzle and testing a claim with a counterexample term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MULTIPLES:r4-B",
        "description": "Chose \\(127\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Went one term past the first counterexample and gave the next term, \\(2 × 63 + 1\\), which is \\(127\\).",
        "remediation": "The first term that is a multiple of \\(9\\) is \\(63\\), so \\(63\\) is the answer."
      },
      {
        "misconceptionId": "G8-MULTIPLES:r4-C",
        "description": "Chose \\(18\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Added \\(1\\) to the term first and then doubled, \\(2 × (3 + 1) = 8\\) and \\(2 × (8 + 1) = 18\\), and gave \\(18\\).",
        "remediation": "The rule is to double the term and then add \\(1\\), so \\(18\\) is not a term and the first multiple of \\(9\\) is \\(63\\)."
      },
      {
        "misconceptionId": "G8-MULTIPLES:r4-D",
        "description": "Chose \\(9\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Took B as the truth-teller, so the terms were \\(4\\), \\(9\\), and gave the multiple \\(9\\).",
        "remediation": "Then the 4th term is \\(39\\), which is not less than \\(35\\), so B is a liar and the first multiple of \\(9\\) is \\(63\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "question": "A box holds \\(8\\) black, \\(7\\) white and \\(2\\) grey tiles. A learner argues about the fewest tiles that must be taken to be sure of four of one colour. Which line contains the first mistake? Line \\(1\\): The worst case takes as many tiles as possible without four of one colour. Line \\(2\\): Black and white can each give \\(3\\) tiles to the worst case. Line \\(3\\): So the worst case is \\(3 + 3 + 3\\), which is \\(9\\) tiles. Line \\(4\\): Taking one more tile must then give four of one colour, so the fewest is \\(10\\) tiles.",
    "options": [
      {
        "text": "Line \\(3\\)",
        "correct": true,
        "feedback": "Correct. Line \\(3\\) is the first false line: it writes \\(3\\) for the grey too, but the box has only \\(2\\) grey tiles, so the worst case is \\(3\\) black, \\(3\\) white and \\(2\\) grey, which is \\(8\\) tiles, not \\(9\\). One more tile gives \\(9\\), so the answer is \\(9\\), not \\(10\\)."
      },
      {
        "text": "Line \\(2\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\). Questioned Line \\(2\\), though black and white each have at least \\(3\\) tiles, so each can give \\(3\\) to the worst case. The first mistake is Line \\(3\\).",
        "misconceptionId": "G8-CASEWORK:r5-B"
      },
      {
        "text": "Line \\(1\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\). Doubted the plan in Line \\(1\\), yet taking as many tiles as possible without four of one colour is exactly the worst case. The first mistake is Line \\(3\\).",
        "misconceptionId": "G8-CASEWORK:r5-C"
      },
      {
        "text": "Line \\(4\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\). Challenged Line \\(4\\), though one more tile after the worst case does give four of one colour, and \\(9 + 1\\), which is \\(10\\), follows from Line \\(3\\). The slip came earlier, in Line \\(3\\).",
        "misconceptionId": "G8-CASEWORK:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked argument about extremes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CASEWORK:r5-B",
        "description": "Chose Line \\(2\\)",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Questioned Line \\(2\\), though black and white each have at least \\(3\\) tiles, so each can give \\(3\\) to the worst case.",
        "remediation": "The first mistake is Line \\(3\\)."
      },
      {
        "misconceptionId": "G8-CASEWORK:r5-C",
        "description": "Chose Line \\(1\\)",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Doubted the plan in Line \\(1\\), yet taking as many tiles as possible without four of one colour is exactly the worst case.",
        "remediation": "The first mistake is Line \\(3\\)."
      },
      {
        "misconceptionId": "G8-CASEWORK:r5-D",
        "description": "Chose Line \\(4\\)",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Challenged Line \\(4\\), though one more tile after the worst case does give four of one colour, and \\(9 + 1\\), which is \\(10\\), follows from Line \\(3\\).",
        "remediation": "The slip came earlier, in Line \\(3\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis of deduction and patterns",
    "question": "In a game each gold token scores \\(4\\) points and each silver token \\(1\\) point. Which if-then claim is true for every player in the table? Table: Player, Gold, Silver | P, \\(3\\), \\(1\\) | Q, \\(2\\), \\(3\\) | R, \\(0\\), \\(9\\) | S, \\(1\\), \\(5\\)",
    "options": [
      {
        "text": "If a player has at least \\(3\\) silver tokens, then the player has fewer than \\(10\\) points",
        "correct": false,
        "feedback": "Chose If a player has at least \\(3\\) silver tokens, then the player has fewer than \\(10\\) points. Linked silver tokens to a small total without working the points out. Player Q has \\(3\\) silver tokens but \\(4 × 2 + 3 = 11\\) points, so the claim fails for Q.",
        "misconceptionId": "G8-PATHS:r6-A"
      },
      {
        "text": "If a player has at least \\(2\\) gold tokens, then the player has at least \\(8\\) points",
        "correct": true,
        "feedback": "Correct. Points are \\(4\\) for each gold token plus \\(1\\) for each silver token: P has \\(13\\), Q has \\(11\\), R has \\(9\\) and S has \\(9\\). The players with at least \\(2\\) gold tokens are P and Q, with \\(13\\) and \\(11\\) points, both at least \\(8\\), so the claim holds for every player."
      },
      {
        "text": "If a player has fewer than \\(2\\) gold tokens, then the player has fewer than \\(8\\) points",
        "correct": false,
        "feedback": "Chose If a player has fewer than \\(2\\) gold tokens, then the player has fewer than \\(8\\) points. Negated both parts of the true claim instead of keeping it. Player R has no gold token, which is fewer than \\(2\\), yet R has \\(9\\) points, so the claim fails for R.",
        "misconceptionId": "G8-OVERLAP:r6-C"
      },
      {
        "text": "If a player has at least \\(2\\) gold tokens, then the player has at least \\(12\\) points",
        "correct": false,
        "feedback": "Chose If a player has at least \\(2\\) gold tokens, then the player has at least \\(12\\) points. Raised the points needed to \\(12\\) by counting each gold token as \\(6\\) points. Player Q has \\(2\\) gold tokens and \\(4 × 2 + 3 = 11\\) points, which is below \\(12\\), so the claim fails for Q.",
        "misconceptionId": "G8-COUNT:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a table with points worked out and an if-then claim.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PATHS:r6-A",
        "description": "Chose If a player has at least \\(3\\) silver tokens, then the player has fewer than \\(10\\) points",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Linked silver tokens to a small total without working the points out.",
        "remediation": "Player Q has \\(3\\) silver tokens but \\(4 × 2 + 3 = 11\\) points, so the claim fails for Q."
      },
      {
        "misconceptionId": "G8-OVERLAP:r6-C",
        "description": "Chose If a player has fewer than \\(2\\) gold tokens, then the player has fewer than \\(8\\) points",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Negated both parts of the true claim instead of keeping it.",
        "remediation": "Player R has no gold token, which is fewer than \\(2\\), yet R has \\(9\\) points, so the claim fails for R."
      },
      {
        "misconceptionId": "G8-COUNT:r6-D",
        "description": "Chose If a player has at least \\(2\\) gold tokens, then the player has at least \\(12\\) points",
        "rootCause": "Counting Off-By-One — Raised the points needed to \\(12\\) by counting each gold token as \\(6\\) points.",
        "remediation": "Player Q has \\(2\\) gold tokens and \\(4 × 2 + 3 = 11\\) points, which is below \\(12\\), so the claim fails for Q."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Statement puzzles",
    "question": "A pattern starts at \\(4\\) and adds the same whole number from \\(2\\) to \\(5\\) each time. A, B, C and D are each a truth-teller or a liar. What is the 5th term? Given: A says: B and C are both liars. Given: B says: The 3rd term is \\(14\\). Given: C says: A is a truth-teller. Given: D says: The 4th term is \\(16\\).",
    "options": [
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Took the number in D's claim as the answer. But D lies, because B is the truth-teller, and the difference from B's claim is \\(5\\). The 5th term is \\(4 + 4 × 5\\), which is \\(24\\).",
        "misconceptionId": "G8-COUNTEREX:r7-A"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Added the difference to the first term only once, \\(4 + 5\\). The 5th term is four differences after the first term, so \\(4 + 4 × 5\\) is \\(24\\).",
        "misconceptionId": "G8-INCOMPLETE:r7-B"
      },
      {
        "text": "\\(24\\)",
        "correct": true,
        "feedback": "Correct. If A told the truth, B and C would be liars, and C's statement \"A is a truth-teller\" would be true, a clash. So A lies, and B and C are not both liars. C says A tells the truth, which is false, so C lies, and B tells the truth. B's claim gives a difference of \\(5\\), because \\(4 + 2 × 5\\) is \\(14\\). The 5th term is then \\(4 + 4 × 5\\), which is \\(24\\)."
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Multiplied the first term by the difference, \\(4 × 5\\), instead of adding. The pattern adds the difference each time, so the 5th term is \\(4 + 4 × 5\\), which is \\(24\\).",
        "misconceptionId": "G8-OPSWAP:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a four-speaker puzzle whose truth-tellers' claims fix a pattern.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNTEREX:r7-A",
        "description": "Chose \\(16\\)",
        "rootCause": "Claim Accepted Without Checking It — Took the number in D's claim as the answer.",
        "remediation": "But D lies, because B is the truth-teller, and the difference from B's claim is \\(5\\). The 5th term is \\(4 + 4 × 5\\), which is \\(24\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r7-B",
        "description": "Chose \\(9\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the difference to the first term only once, \\(4 + 5\\).",
        "remediation": "The 5th term is four differences after the first term, so \\(4 + 4 × 5\\) is \\(24\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:r7-D",
        "description": "Chose \\(20\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the first term by the difference, \\(4 × 5\\), instead of adding.",
        "remediation": "The pattern adds the difference each time, so the 5th term is \\(4 + 4 × 5\\), which is \\(24\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "question": "Four pupils A, B, C and D have different heights. Which statement must be true? Given: If A is taller than B, then D is the tallest. Given: D is not the tallest. Given: A is taller than C.",
    "options": [
      {
        "text": "A is taller than B",
        "correct": false,
        "feedback": "Chose A is taller than B. Took the if part of the first fact as the fact itself; D is not the tallest, so A cannot be taller than B.",
        "misconceptionId": "G8-OTHER:r8-A"
      },
      {
        "text": "D is the tallest",
        "correct": false,
        "feedback": "Chose D is the tallest. Took the then part of the first fact as the fact itself; the second fact says D is not the tallest.",
        "misconceptionId": "G8-OTHER:r8-B"
      },
      {
        "text": "D is taller than A",
        "correct": false,
        "feedback": "Chose D is taller than A. Treated a case that can happen as if it were certain; D can be taller than A, but D can also be shorter than A, so this statement may be false.",
        "misconceptionId": "G8-CASEWORK:r8-C"
      },
      {
        "text": "B is taller than C",
        "correct": true,
        "feedback": "Correct. D is not the tallest, so A is not taller than B, which means B is taller than A. With A taller than C, B is taller than A and A is taller than C, so B is taller than C."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for using a contrapositive to decide what must be true about a ranking.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:r8-A",
        "description": "Chose A is taller than B",
        "rootCause": "Not Yet Grouped (Grade 8) — Took the if part of the first fact as the fact itself; D is not the tallest, so A cannot be taller than B.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-OTHER:r8-B",
        "description": "Chose D is the tallest",
        "rootCause": "Not Yet Grouped (Grade 8) — Took the then part of the first fact as the fact itself; the second fact says D is not the tallest.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-CASEWORK:r8-C",
        "description": "Chose D is taller than A",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Treated a case that can happen as if it were certain; D can be taller than A, but D can also be shorter than A, so this statement may be false.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "question": "Four teams play each other once. A win scores three points, a draw one point and a loss none. A team goes through if at most one team has more points than it. Which statement is correct?",
    "options": [
      {
        "text": "A team with \\(5\\) points always goes through.",
        "correct": true,
        "feedback": "Correct. A team with \\(4\\) points can be third behind two teams on \\(6\\), so \\(4\\) is not enough. A team with \\(5\\) points has one win and two draws and no loss. A team above it needs \\(6\\) points, which takes \\(2\\) wins. Of two such teams, one did not beat the other, so its \\(2\\) wins are against the other two teams, including the team on \\(5\\) points, which has no loss. That cannot happen, so \\(5\\) points always goes through."
      },
      {
        "text": "A team with \\(4\\) points can never go through.",
        "correct": false,
        "feedback": "Chose A team with \\(4\\) points can never go through. Looked only at the case where two teams on \\(6\\) points are above a team on \\(4\\). The points can also be \\(7\\), \\(4\\), \\(3\\) and \\(1\\), where the team on \\(4\\) is second, so a team with \\(4\\) points can go through.",
        "misconceptionId": "G8-CASEWORK:r9-B"
      },
      {
        "text": "A team with \\(5\\) points can fail to go through.",
        "correct": false,
        "feedback": "Chose A team with \\(5\\) points can fail to go through. Assumed a team with \\(5\\) points can be caught by two teams on \\(6\\). A team with \\(5\\) points has one win and two draws, and two teams above it cannot both reach \\(6\\) points, so it cannot fail.",
        "misconceptionId": "G8-OVERLAP:r9-C"
      },
      {
        "text": "A team with \\(6\\) points can fail to go through.",
        "correct": false,
        "feedback": "Chose A team with \\(6\\) points can fail to go through. Thought two teams could both finish on \\(7\\) points above a team on \\(6\\). Two teams on \\(7\\) points leave the other two teams with at most \\(3\\) points between them, so no team with \\(6\\) points can be behind them.",
        "misconceptionId": "G8-OVERLAP:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the fewest points that guarantee a place.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CASEWORK:r9-B",
        "description": "Chose A team with \\(4\\) points can never go through.",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Looked only at the case where two teams on \\(6\\) points are above a team on \\(4\\).",
        "remediation": "The points can also be \\(7\\), \\(4\\), \\(3\\) and \\(1\\), where the team on \\(4\\) is second, so a team with \\(4\\) points can go through."
      },
      {
        "misconceptionId": "G8-OVERLAP:r9-C",
        "description": "Chose A team with \\(5\\) points can fail to go through.",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Assumed a team with \\(5\\) points can be caught by two teams on \\(6\\).",
        "remediation": "A team with \\(5\\) points has one win and two draws, and two teams above it cannot both reach \\(6\\) points, so it cannot fail."
      },
      {
        "misconceptionId": "G8-OVERLAP:r9-D",
        "description": "Chose A team with \\(6\\) points can fail to go through.",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Thought two teams could both finish on \\(7\\) points above a team on \\(6\\).",
        "remediation": "Two teams on \\(7\\) points leave the other two teams with at most \\(3\\) points between them, so no team with \\(6\\) points can be behind them."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "question": "A shelf held some books. The library removed \\(3\\) books in week \\(1\\), \\(5\\) in week \\(2\\), \\(7\\) in week \\(3\\), and so on to week \\(12\\). Then \\(45\\) books were added, leaving \\(150\\). How many books were there at the start?",
    "options": [
      {
        "text": "\\(285\\)",
        "correct": false,
        "feedback": "Chose \\(285\\). Took the last week as \\(3 + 12 × 2\\), which is \\(27\\), instead of \\(3 + 11 × 2\\), which is \\(25\\), so the removals came to \\(12 × 30 ÷ 2 = 180\\) and the start to \\(285\\). The last week is \\(25\\), the removals total \\(168\\), and the start was \\(105 + 168\\), which is \\(273\\).",
        "misconceptionId": "G8-WORKBACK:r10-A"
      },
      {
        "text": "\\(183\\)",
        "correct": false,
        "feedback": "Chose \\(183\\). Added the numbers \\(1\\) to \\(12\\), \\(12 × 13 ÷ 2 = 78\\), as the books removed, though the removals start at \\(3\\) and go up by \\(2\\). They total \\(168\\), so the start was \\(105 + 168\\), which is \\(273\\).",
        "misconceptionId": "G8-WORKBACK:r10-B"
      },
      {
        "text": "\\(273\\)",
        "correct": true,
        "feedback": "Correct. Work backwards. Taking off the \\(45\\) new books leaves \\(150 − 45\\), which is \\(105\\). The removals go \\(3\\), \\(5\\), \\(7\\), up to \\(3 + 11 × 2\\), which is \\(25\\), in week \\(12\\), so they total \\(12 × (3 + 25) ÷ 2 = 168\\), and at the start there were \\(105 + 168\\), which is \\(273\\)."
      },
      {
        "text": "\\(441\\)",
        "correct": false,
        "feedback": "Chose \\(441\\). Multiplied \\(12 × 28 = 336\\) for the books removed and did not halve. The first and last weeks pair to \\(28\\), so \\(12\\) weeks make \\(6\\) pairs and \\(6 × 28 = 168\\), and the start was \\(105 + 168\\), which is \\(273\\).",
        "misconceptionId": "G8-WORKBACK:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding up a run of numbers by pairing and working backwards.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:r10-A",
        "description": "Chose \\(285\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Took the last week as \\(3 + 12 × 2\\), which is \\(27\\), instead of \\(3 + 11 × 2\\), which is \\(25\\), so the removals came to \\(12 × 30 ÷ 2 = 180\\) and the start to \\(285\\).",
        "remediation": "The last week is \\(25\\), the removals total \\(168\\), and the start was \\(105 + 168\\), which is \\(273\\)."
      },
      {
        "misconceptionId": "G8-WORKBACK:r10-B",
        "description": "Chose \\(183\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Added the numbers \\(1\\) to \\(12\\), \\(12 × 13 ÷ 2 = 78\\), as the books removed, though the removals start at \\(3\\) and go up by \\(2\\).",
        "remediation": "They total \\(168\\), so the start was \\(105 + 168\\), which is \\(273\\)."
      },
      {
        "misconceptionId": "G8-WORKBACK:r10-D",
        "description": "Chose \\(441\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Multiplied \\(12 × 28 = 336\\) for the books removed and did not halve.",
        "remediation": "The first and last weeks pair to \\(28\\), so \\(12\\) weeks make \\(6\\) pairs and \\(6 × 28 = 168\\), and the start was \\(105 + 168\\), which is \\(273\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "question": "Jars A, B, C and D hold \\(6\\), \\(5\\), \\(10\\) and \\(3\\) stones. A move takes \\(3\\) stones from one jar and adds \\(1\\) to each other jar. Which statement about reaching \\(8\\), \\(5\\), \\(7\\) and \\(4\\) in order is true?",
    "options": [
      {
        "text": "It can be done, because the total stays \\(24\\) and \\(8 + 5 + 7 + 4\\) is \\(24\\)",
        "correct": false,
        "feedback": "Chose It can be done, because the total stays \\(24\\) and \\(8 + 5 + 7 + 4\\) is \\(24\\). Used the total, which stays \\(24\\) on every move, and \\(8 + 5 + 7 + 4\\), which is \\(24\\), but a matching total does not make the jars reachable. Jars A and C always leave the same remainder on division by \\(4\\), and \\(8\\) and \\(7\\) do not.",
        "misconceptionId": "G8-PROBTOTAL:r11-A"
      },
      {
        "text": "It cannot be done, because jars A and C always leave the same remainder on division by \\(4\\)",
        "correct": true,
        "feedback": "Correct. Taking \\(3\\) from a jar is the same, for remainders on division by \\(4\\), as adding \\(1\\), and each other jar gains \\(1\\), so every remainder goes up by \\(1\\). Jars A and C start at \\(6\\) and \\(10\\), both remainder \\(2\\), so they stay equal, but \\(8\\) and \\(7\\) leave remainders \\(0\\) and \\(3\\)."
      },
      {
        "text": "It can be done, because each move adds a stone to jar A, so it can grow to \\(8\\)",
        "correct": false,
        "feedback": "Chose It can be done, because each move adds a stone to jar A, so it can grow to \\(8\\). Noticed that jar A gains a stone on most moves, but jar A also loses \\(3\\) on some moves, and reaching \\(8\\) in jar A does not settle the other jars. Jars A and C always leave the same remainder on division by \\(4\\), and \\(8\\) and \\(7\\) do not.",
        "misconceptionId": "G8-WRONGOP:r11-C"
      },
      {
        "text": "It cannot be done, because jar B always holds an odd number of stones",
        "correct": false,
        "feedback": "Chose It cannot be done, because jar B always holds an odd number of stones. Assumed jar B stays odd, but jar B starts at \\(5\\) and gains a stone on a move from another jar, becoming \\(6\\). The reason that works is that jars A and C always leave the same remainder on division by \\(4\\).",
        "misconceptionId": "G8-PARITY:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for showing with an unchanging remainder that a target is impossible.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PROBTOTAL:r11-A",
        "description": "Chose It can be done, because the total stays \\(24\\) and \\(8 + 5 + 7 + 4\\) is \\(24\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Used the total, which stays \\(24\\) on every move, and \\(8 + 5 + 7 + 4\\), which is \\(24\\), but a matching total does not make the jars reachable.",
        "remediation": "Jars A and C always leave the same remainder on division by \\(4\\), and \\(8\\) and \\(7\\) do not."
      },
      {
        "misconceptionId": "G8-WRONGOP:r11-C",
        "description": "Chose It can be done, because each move adds a stone to jar A, so it can grow to \\(8\\)",
        "rootCause": "Wrong Operation Substituted — Noticed that jar A gains a stone on most moves, but jar A also loses \\(3\\) on some moves, and reaching \\(8\\) in jar A does not settle the other jars.",
        "remediation": "Jars A and C always leave the same remainder on division by \\(4\\), and \\(8\\) and \\(7\\) do not."
      },
      {
        "misconceptionId": "G8-PARITY:r11-D",
        "description": "Chose It cannot be done, because jar B always holds an odd number of stones",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Assumed jar B stays odd, but jar B starts at \\(5\\) and gains a stone on a move from another jar, becoming \\(6\\).",
        "remediation": "The reason that works is that jars A and C always leave the same remainder on division by \\(4\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis of deduction and patterns",
    "question": "A league has four clubs and every pair plays once. A win gives \\(4\\) points, a draw \\(1\\) and a loss \\(0\\). A club is certain if it must have more points than at least two others. Which statement is true?",
    "options": [
      {
        "text": "A team with \\(8\\) points is certain, because it has won two games",
        "correct": false,
        "feedback": "Chose A team with \\(8\\) points is certain, because it has won two games. Counted two wins as enough, \\(2 × 4 = 8\\). Three teams can win in a circle, A beats B and D, B beats C and D, C beats A and D, and A, B and C all finish on \\(8\\) with only D below. One more point from a draw gives \\(9\\), which is certain.",
        "misconceptionId": "G8-COUNT:r12-A"
      },
      {
        "text": "A team with \\(6\\) points is certain, because it has a win and two draws",
        "correct": false,
        "feedback": "Chose A team with \\(6\\) points is certain, because it has a win and two draws. Counted a win and two draws as enough, \\(4 + 1 + 1 = 6\\). A beats D and draws with B and C, while B and C draw each other and beat D, and then A, B and C all have \\(6\\) with only D below, so \\(6\\) is not certain.",
        "misconceptionId": "G8-COUNT:r12-B"
      },
      {
        "text": "Only a team with \\(12\\) points is certain, because it has won every game",
        "correct": false,
        "feedback": "Chose Only a team with \\(12\\) points is certain, because it has won every game. Thought a team must win every game, \\(3 × 4 = 12\\). A team with two wins and a draw has \\(9\\) points, and the two teams it beat each lost a game, so each has at most \\(8\\). So \\(9\\) is certain as well.",
        "misconceptionId": "G8-ATLEAST:r12-C"
      },
      {
        "text": "A team with \\(9\\) points is certain, but a team with \\(8\\) points is not",
        "correct": true,
        "feedback": "Correct. Two wins and a draw give \\(9\\) points. The two teams beaten each lost a game, so each has at most \\(8\\) points, below \\(9\\). Two wins give \\(8\\), but A beats B and D, B beats C and D, C beats A and D leaves A, B and C all on \\(8\\) with only D below, so \\(8\\) is not certain."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a round robin and the least total that guarantees a place.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:r12-A",
        "description": "Chose A team with \\(8\\) points is certain, because it has won two games",
        "rootCause": "Counting Off-By-One — Counted two wins as enough, \\(2 × 4 = 8\\).",
        "remediation": "Three teams can win in a circle, A beats B and D, B beats C and D, C beats A and D, and A, B and C all finish on \\(8\\) with only D below. One more point from a draw gives \\(9\\), which is certain."
      },
      {
        "misconceptionId": "G8-COUNT:r12-B",
        "description": "Chose A team with \\(6\\) points is certain, because it has a win and two draws",
        "rootCause": "Counting Off-By-One — Counted a win and two draws as enough, \\(4 + 1 + 1 = 6\\).",
        "remediation": "A beats D and draws with B and C, while B and C draw each other and beat D, and then A, B and C all have \\(6\\) with only D below, so \\(6\\) is not certain."
      },
      {
        "misconceptionId": "G8-ATLEAST:r12-C",
        "description": "Chose Only a team with \\(12\\) points is certain, because it has won every game",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Thought a team must win every game, \\(3 × 4 = 12\\).",
        "remediation": "A team with two wins and a draw has \\(9\\) points, and the two teams it beat each lost a game, so each has at most \\(8\\). So \\(9\\) is certain as well."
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
  title: "Logic, Deduction and Patterns — Synthesis",
  subtitle: "Grade 8 · Level 3 · Synthesis",
  description: "Statement puzzles, conditionals and counterexamples, ordering, grids and tables, patterns and sequences, and extremal and invariant reasoning — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together, including finding the first mistake in a worked deduction and deciding which statement is always, or not always, true. Many questions join two ideas, so write your working before you choose. It is untimed. A truth-teller always tells the truth and a liar always lies. \"Must be true\" means true in every case the facts allow, \"may be true\" means true in some cases and false in others, and \"cannot be true\" means false in every case. \"Exactly one\" means one and no more. For \"if P then Q\", the converse is \"if Q then P\" and the contrapositive is \"if not Q then not P\". A statement is \"always true\" for a group only if it holds for every member of the group and the group has members that meet its \"if\" part. A pattern rule is named in the question or fixed by at least four terms. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
