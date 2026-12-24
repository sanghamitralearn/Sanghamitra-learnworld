// Logic, Deduction and Patterns — Grade 8, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch22-logic-deduction-patterns-level-2.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch22LogicDeductionPatternsL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-22-logic-deduction-patterns";
const CHAPTER_NAME = "Logic, Deduction and Patterns";
const LEVEL = 2;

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
    "question": "Two quiz players, A and B, are each a truth-teller or a liar. Who is a liar? Given: A says: B and I are both truth-tellers. Given: B says: A is a liar.",
    "options": [
      {
        "text": "Both A and B",
        "correct": false,
        "feedback": "Chose Both A and B. Took the opposite of \"B and I are both truth-tellers\" to be \"both are liars\". The opposite only says they are not both truth-tellers. B's statement that A is a liar is true, so B tells the truth and only A lies.",
        "misconceptionId": "G8-OVERLAP:w1-A"
      },
      {
        "text": "Only B",
        "correct": false,
        "feedback": "Chose Only B. Called B the liar because B is the one who accuses A. If B lied, A would be a truth-teller and A's statement would make B a truth-teller, a clash. So B tells the truth.",
        "misconceptionId": "G8-INCOMPLETE:w1-B"
      },
      {
        "text": "Only A",
        "correct": true,
        "feedback": "Correct. If A told the truth, B would be a truth-teller and B's statement \"A is a liar\" would be false, a clash. So A is a liar, A's statement is false, and B's statement is true, so B tells the truth."
      },
      {
        "text": "Neither A nor B",
        "correct": false,
        "feedback": "Chose Neither A nor B. Supposed A tells the truth, so both are truth-tellers, and stopped when no clash had appeared. But then B's statement \"A is a liar\" would be false from a truth-teller, a clash, so A is a liar.",
        "misconceptionId": "G8-OVERLAP:w1-D"
      }
    ],
    "retryHint": "Suppose A tells the truth, follow what A says about B, then check whether B's own statement can be true.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers knights and knaves.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:w1-A",
        "description": "Chose Both A and B",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the opposite of \"B and I are both truth-tellers\" to be \"both are liars\".",
        "remediation": "The opposite only says they are not both truth-tellers. B's statement that A is a liar is true, so B tells the truth and only A lies."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w1-B",
        "description": "Chose Only B",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Called B the liar because B is the one who accuses A.",
        "remediation": "If B lied, A would be a truth-teller and A's statement would make B a truth-teller, a clash. So B tells the truth."
      },
      {
        "misconceptionId": "G8-OVERLAP:w1-D",
        "description": "Chose Neither A nor B",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Supposed A tells the truth, so both are truth-tellers, and stopped when no clash had appeared.",
        "remediation": "But then B's statement \"A is a liar\" would be false from a truth-teller, a clash, so A is a liar."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "question": "Which statement is the converse of the statement given? Given: If a pupil is in Team Red, then the pupil is in Year \\(8\\).",
    "options": [
      {
        "text": "If a pupil is in Year \\(8\\), then the pupil is in Team Red",
        "correct": true,
        "feedback": "Correct. The converse of \"if a pupil is in Team Red, then the pupil is in Year \\(8\\)\" swaps the two parts: if a pupil is in Year \\(8\\), then the pupil is in Team Red."
      },
      {
        "text": "If a pupil is in Year \\(8\\), then the pupil is not in Team Red",
        "correct": false,
        "feedback": "Chose If a pupil is in Year \\(8\\), then the pupil is not in Team Red. The parts were put in the converse order, but a not was added to the new then part; the converse changes only the order of the parts and leaves each part as it was.",
        "misconceptionId": "G8-INCOMPLETE:w2-B"
      },
      {
        "text": "If a pupil is not in Year \\(8\\), then the pupil is not in Team Red",
        "correct": false,
        "feedback": "Chose If a pupil is not in Year \\(8\\), then the pupil is not in Team Red. Swapped the two parts and made each part negative, which builds the contrapositive; the converse only swaps the parts.",
        "misconceptionId": "G8-SIGN:w2-C"
      },
      {
        "text": "If a pupil is in Team Red, then the pupil is not in Year \\(8\\)",
        "correct": false,
        "feedback": "Chose If a pupil is in Team Red, then the pupil is not in Year \\(8\\). Kept both parts where they were and made only the then part negative; the converse swaps the parts and adds no negatives.",
        "misconceptionId": "G8-OVERLAP:w2-D"
      }
    ],
    "retryHint": "Mark the words after if and the words after then, then compare each option with those two parts.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the converse of an if-then statement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:w2-B",
        "description": "Chose If a pupil is in Year \\(8\\), then the pupil is not in Team Red",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The parts were put in the converse order, but a not was added to the new then part; the converse changes only the order of the parts and leaves each part as it was.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-SIGN:w2-C",
        "description": "Chose If a pupil is not in Year \\(8\\), then the pupil is not in Team Red",
        "rootCause": "Sign Error (Negative Numbers) — Swapped the two parts and made each part negative, which builds the contrapositive; the converse only swaps the parts.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G8-OVERLAP:w2-D",
        "description": "Chose If a pupil is in Team Red, then the pupil is not in Year \\(8\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Kept both parts where they were and made only the then part negative; the converse swaps the parts and adds no negatives.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "question": "Four cousins have different ages. Who is the oldest? Given: A is older than B. Given: C is older than D. Given: D is older than A.",
    "options": [
      {
        "text": "A",
        "correct": false,
        "feedback": "Chose A. Took A, who is older than B, as the oldest after one fact. D is older than A, so A is not the oldest.",
        "misconceptionId": "G8-OTHER:w3-A"
      },
      {
        "text": "B",
        "correct": false,
        "feedback": "Chose B. Took B because B is named in only one fact, as if B were the odd one out. A is older than B, so B is the youngest.",
        "misconceptionId": "G8-INCOMPLETE:w3-B"
      },
      {
        "text": "D",
        "correct": false,
        "feedback": "Chose D. Took D, who is older than A, as the oldest after two facts. C is older than D, so D is not the oldest.",
        "misconceptionId": "G8-OTHER:w3-C"
      },
      {
        "text": "C",
        "correct": true,
        "feedback": "Correct. C is older than D, D is older than A, and A is older than B, so C is the oldest."
      }
    ],
    "retryHint": "Link the facts into one chain, putting each person in the chain next to the person they are compared with, and read the end.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers putting people in order from comparisons.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:w3-A",
        "description": "Chose A",
        "rootCause": "Not Yet Grouped (Grade 8) — Took A, who is older than B, as the oldest after one fact.",
        "remediation": "D is older than A, so A is not the oldest."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w3-B",
        "description": "Chose B",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took B because B is named in only one fact, as if B were the odd one out.",
        "remediation": "A is older than B, so B is the youngest."
      },
      {
        "misconceptionId": "G8-OTHER:w3-C",
        "description": "Chose D",
        "rootCause": "Not Yet Grouped (Grade 8) — Took D, who is older than A, as the oldest after two facts.",
        "remediation": "C is older than D, so D is not the oldest."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "question": "The house numbers on one side of a road are \\(9\\), \\(11\\), \\(13\\) and \\(15\\), and they go on in the same way. What is the 25th house number? Terms: \\(9\\), \\(11\\), \\(13\\), \\(15\\)",
    "options": [
      {
        "text": "\\(59\\)",
        "correct": false,
        "feedback": "Chose \\(59\\). Added \\(25\\) steps of \\(2\\) to the first number (\\(25 × 2 = 50\\), then \\(9 + 50\\), which is \\(59\\)), which is one step too many. House \\(25\\) is \\(24\\) steps after house \\(1\\), so \\(9 + 24 × 2\\), which is \\(57\\).",
        "misconceptionId": "G8-STEPCOUNT:w4-A"
      },
      {
        "text": "\\(57\\)",
        "correct": true,
        "feedback": "Correct. Going from house \\(1\\) to house \\(25\\) takes \\(24\\) steps of \\(2\\), so \\(24 × 2 = 48\\) and \\(9 + 48\\), which is \\(57\\)."
      },
      {
        "text": "\\(50\\)",
        "correct": false,
        "feedback": "Chose \\(50\\). Multiplied the house position by the step, \\(25 × 2 = 50\\), and left out the first number \\(9\\). House \\(25\\) is \\(9 + 24 × 2\\), which is \\(57\\).",
        "misconceptionId": "G8-INCOMPLETE:w4-C"
      },
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). Found \\(24\\) steps of \\(2\\), \\(24 × 2 = 48\\), and gave that as the answer without the first number. Adding it, \\(9 + 48\\), which is \\(57\\).",
        "misconceptionId": "G8-INCOMPLETE:w4-D"
      }
    ],
    "retryHint": "Find the step between neighbouring house numbers, then count how many steps lie between the first house and the house asked for.",
    "backward": "Stage 9 Chapter 9 covers the nth term of a linear sequence and using it to find a term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-STEPCOUNT:w4-A",
        "description": "Chose \\(59\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added \\(25\\) steps of \\(2\\) to the first number (\\(25 × 2 = 50\\), then \\(9 + 50\\), which is \\(59\\)), which is one step too many.",
        "remediation": "House \\(25\\) is \\(24\\) steps after house \\(1\\), so \\(9 + 24 × 2\\), which is \\(57\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w4-C",
        "description": "Chose \\(50\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the house position by the step, \\(25 × 2 = 50\\), and left out the first number \\(9\\).",
        "remediation": "House \\(25\\) is \\(9 + 24 × 2\\), which is \\(57\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w4-D",
        "description": "Chose \\(48\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found \\(24\\) steps of \\(2\\), \\(24 × 2 = 48\\), and gave that as the answer without the first number.",
        "remediation": "Adding it, \\(9 + 48\\), which is \\(57\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "question": "Kabir has some marbles. He gets \\(4\\) more, doubles his marbles and then gives away \\(6\\). Now he has \\(106\\) marbles. How many did he start with?",
    "options": [
      {
        "text": "\\(57\\)",
        "correct": false,
        "feedback": "Chose \\(57\\). Took away \\(4\\) from \\(106\\) first, then halved and added \\(6\\), which undoes the steps in the order they were done. The last step is undone first: \\(106 + 6\\), which is \\(112\\), \\(112 ÷ 2 = 56\\) and \\(56 − 4\\), which is \\(52\\).",
        "misconceptionId": "G8-WORKBACK:w5-A"
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). Added \\(4\\) at the end, \\(56 + 4\\), which is \\(60\\), instead of undoing the \\(4\\) he got. Undoing getting \\(4\\) more means taking away \\(4\\), so \\(56 − 4\\), which is \\(52\\).",
        "misconceptionId": "G8-WORKBACK:w5-B"
      },
      {
        "text": "\\(56\\)",
        "correct": false,
        "feedback": "Chose \\(56\\). Undid the giving away and the doubling, \\(112 ÷ 2 = 56\\), but never took away the \\(4\\) marbles he got first. The first step is undone last, so \\(56 − 4\\), which is \\(52\\).",
        "misconceptionId": "G8-WORKBACK:w5-C"
      },
      {
        "text": "\\(52\\)",
        "correct": true,
        "feedback": "Correct. Start with \\(106\\) and undo the last step first: \\(106 + 6\\), which is \\(112\\), then \\(112 ÷ 2 = 56\\), then \\(56 − 4\\), which is \\(52\\)."
      }
    ],
    "retryHint": "Write the steps in the order Kabir did them, then decide what to do to \\(106\\) to get back to the start.",
    "backward": "Stage 9 Chapter 4, solving a linear equation by undoing operations; working back through a list of steps is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers working backwards.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:w5-A",
        "description": "Chose \\(57\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Took away \\(4\\) from \\(106\\) first, then halved and added \\(6\\), which undoes the steps in the order they were done.",
        "remediation": "The last step is undone first: \\(106 + 6\\), which is \\(112\\), \\(112 ÷ 2 = 56\\) and \\(56 − 4\\), which is \\(52\\)."
      },
      {
        "misconceptionId": "G8-WORKBACK:w5-B",
        "description": "Chose \\(60\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Added \\(4\\) at the end, \\(56 + 4\\), which is \\(60\\), instead of undoing the \\(4\\) he got.",
        "remediation": "Undoing getting \\(4\\) more means taking away \\(4\\), so \\(56 − 4\\), which is \\(52\\)."
      },
      {
        "misconceptionId": "G8-WORKBACK:w5-C",
        "description": "Chose \\(56\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Undid the giving away and the doubling, \\(112 ÷ 2 = 56\\), but never took away the \\(4\\) marbles he got first.",
        "remediation": "The first step is undone last, so \\(56 − 4\\), which is \\(52\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis of deduction and patterns",
    "question": "Boxes X, Y and Z hold different numbers of pencils: \\(13\\), \\(18\\) and \\(41\\). What is the total in boxes Y and Z? Given: X holds fewer than Y. Given: Z holds more than Y.",
    "options": [
      {
        "text": "\\(54\\)",
        "correct": false,
        "feedback": "Chose \\(54\\). Added boxes X and Z, \\(13 + 41 = 54\\), which is the wrong pair. Boxes Y and Z hold \\(18\\) and \\(41\\), so \\(18 + 41 = 59\\).",
        "misconceptionId": "G8-PAIRS:w6-A"
      },
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\). Added all three boxes, \\(13 + 18 + 41 = 72\\), instead of only Y and Z. Y and Z hold \\(18\\) and \\(41\\), so \\(18 + 41 = 59\\).",
        "misconceptionId": "G8-INCOMPLETE:w6-B"
      },
      {
        "text": "\\(59\\)",
        "correct": true,
        "feedback": "Correct. X holds fewer than Y and Z holds more than Y, so X holds \\(13\\), Y holds \\(18\\) and Z holds \\(41\\). Boxes Y and Z hold \\(18 + 41 = 59\\) pencils."
      },
      {
        "text": "\\(31\\)",
        "correct": false,
        "feedback": "Chose \\(31\\). Added boxes X and Y, \\(13 + 18 = 31\\), which is the wrong pair. Boxes Y and Z hold \\(18\\) and \\(41\\), so \\(18 + 41 = 59\\).",
        "misconceptionId": "G8-PAIRS:w6-D"
      }
    ],
    "retryHint": "Use the two clues to put the three numbers in order, then add only the two boxes asked about.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers grid deduction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PAIRS:w6-A",
        "description": "Chose \\(54\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Added boxes X and Z, \\(13 + 41 = 54\\), which is the wrong pair.",
        "remediation": "Boxes Y and Z hold \\(18\\) and \\(41\\), so \\(18 + 41 = 59\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w6-B",
        "description": "Chose \\(72\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added all three boxes, \\(13 + 18 + 41 = 72\\), instead of only Y and Z.",
        "remediation": "Y and Z hold \\(18\\) and \\(41\\), so \\(18 + 41 = 59\\)."
      },
      {
        "misconceptionId": "G8-PAIRS:w6-D",
        "description": "Chose \\(31\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Added boxes X and Y, \\(13 + 18 = 31\\), which is the wrong pair.",
        "remediation": "Boxes Y and Z hold \\(18\\) and \\(41\\), so \\(18 + 41 = 59\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "question": "A coach says that all \\(6\\) players in a team wore a hat. Which statement is true in exactly the cases where the coach is wrong?",
    "options": [
      {
        "text": "At least one of the \\(6\\) players did not wear a hat",
        "correct": true,
        "feedback": "Correct. The coach is wrong exactly when the claim fails for at least one player, so the opposite is that at least one of the \\(6\\) players did not wear a hat."
      },
      {
        "text": "None of the \\(6\\) players wore a hat",
        "correct": false,
        "feedback": "Chose None of the \\(6\\) players wore a hat. Turned all into none; the coach is wrong as soon as one player has no hat, even when the other \\(5\\) players wear one.",
        "misconceptionId": "G8-COMPLEMENT:w7-B"
      },
      {
        "text": "Some of the \\(6\\) players wore a hat",
        "correct": false,
        "feedback": "Chose Some of the \\(6\\) players wore a hat. Took some as the opposite of all; but when all \\(6\\) players wore a hat, some wore one too, so this is true in a case where the coach is right.",
        "misconceptionId": "G8-CASEWORK:w7-C"
      },
      {
        "text": "Exactly one of the \\(6\\) players did not wear a hat",
        "correct": false,
        "feedback": "Chose Exactly one of the \\(6\\) players did not wear a hat. Counted one player without a hat as the only case; \\(2\\) or more players could have no hat and the coach is wrong then too.",
        "misconceptionId": "G8-CASEWORK:w7-D"
      }
    ],
    "retryHint": "Think of a case where the coach is right and a case where the coach is wrong, and test each option in both cases.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers negating a statement about all.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPLEMENT:w7-B",
        "description": "Chose None of the \\(6\\) players wore a hat",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Turned all into none; the coach is wrong as soon as one player has no hat, even when the other \\(5\\) players wear one.",
        "remediation": "\"At least one\" = all − none. Count the ones to leave out, then take them from the total; do not give the left-out count as the answer."
      },
      {
        "misconceptionId": "G8-CASEWORK:w7-C",
        "description": "Chose Some of the \\(6\\) players wore a hat",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Took some as the opposite of all; but when all \\(6\\) players wore a hat, some wore one too, so this is true in a case where the coach is right.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G8-CASEWORK:w7-D",
        "description": "Chose Exactly one of the \\(6\\) players did not wear a hat",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Counted one player without a hat as the only case; \\(2\\) or more players could have no hat and the coach is wrong then too.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "question": "A teacher puts counters in rows of \\(7\\) and has \\(2\\) left over. In rows of \\(9\\), \\(4\\) are left over. What is the smallest number of counters she could have?",
    "options": [
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). Swapped the leftovers, \\(4\\) left over in rows of \\(7\\) and \\(2\\) in rows of \\(9\\), which \\(11\\) does. The teacher has \\(2\\) left in rows of \\(7\\) and \\(4\\) in rows of \\(9\\), and \\(58\\) does that.",
        "misconceptionId": "G8-SWAP:w8-A"
      },
      {
        "text": "\\(58\\)",
        "correct": true,
        "feedback": "Correct. Rows of \\(7\\) with \\(2\\) left over means \\(7\\), \\(14\\), \\(21\\) and so on plus \\(2\\): \\(9\\), \\(16\\), \\(23\\), \\(30\\), \\(37\\), \\(44\\), \\(51\\), \\(58\\). The first of these that is \\(4\\) more than a multiple of \\(9\\) is \\(58\\), since \\(54 + 4\\), which is \\(58\\)."
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Treated the leftovers as spaces still to fill, since \\(5\\) is \\(2\\) short of \\(7\\) and \\(4\\) short of \\(9\\). \\(5\\) in rows of \\(7\\) leaves \\(5\\) over, so that does not fit; \\(58\\) does.",
        "misconceptionId": "G8-REMAINDER:w8-C"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Added the two leftovers, \\(2 + 4\\), which is \\(6\\), instead of finding a number that leaves both. \\(6\\) in rows of \\(7\\) leaves \\(6\\) over, so the smallest number is \\(58\\).",
        "misconceptionId": "G8-OVERLAP:w8-D"
      }
    ],
    "retryHint": "List the numbers that leave \\(2\\) over in rows of \\(7\\), then test each one against rows of \\(9\\).",
    "backward": "Grade \\(8\\) Chapter N1, multiples and remainders; the greatest or least number meeting remainder conditions is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers extremal divisibility.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SWAP:w8-A",
        "description": "Chose \\(11\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the leftovers, \\(4\\) left over in rows of \\(7\\) and \\(2\\) in rows of \\(9\\), which \\(11\\) does.",
        "remediation": "The teacher has \\(2\\) left in rows of \\(7\\) and \\(4\\) in rows of \\(9\\), and \\(58\\) does that."
      },
      {
        "misconceptionId": "G8-REMAINDER:w8-C",
        "description": "Chose \\(5\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Treated the leftovers as spaces still to fill, since \\(5\\) is \\(2\\) short of \\(7\\) and \\(4\\) short of \\(9\\).",
        "remediation": "\\(5\\) in rows of \\(7\\) leaves \\(5\\) over, so that does not fit; \\(58\\) does."
      },
      {
        "misconceptionId": "G8-OVERLAP:w8-D",
        "description": "Chose \\(6\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the two leftovers, \\(2 + 4\\), which is \\(6\\), instead of finding a number that leaves both.",
        "remediation": "\\(6\\) in rows of \\(7\\) leaves \\(6\\) over, so the smallest number is \\(58\\)."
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
    "question": "Three people A, B and C are each a truth-teller or a liar. Each says how many of the three are liars. How many of the three are liars? Given: A says: Exactly \\(1\\) of us is a liar. Given: B says: Exactly \\(2\\) of us are liars. Given: C says: Exactly \\(3\\) of us are liars.",
    "options": [
      {
        "text": "None",
        "correct": false,
        "feedback": "Chose None. Assumed everyone tells the truth because no statement had been tested. If nobody lies, A's claim that exactly \\(1\\) is a liar would be false from a truth-teller, a clash.",
        "misconceptionId": "G8-COUNTEREX:d1-A"
      },
      {
        "text": "One",
        "correct": false,
        "feedback": "Chose One. Counted the truth-tellers instead of the liars. Only B tells the truth, and the other two, A and C, are liars, so the number of liars is \\(2\\).",
        "misconceptionId": "G8-COUNT:d1-B"
      },
      {
        "text": "Two",
        "correct": true,
        "feedback": "Correct. The three claims differ, so at most one can be true. If none were true, all three would be liars and C would be right, a clash. So exactly one is true, and the one that fits is B's: A and C lie, so \\(2\\) are liars."
      },
      {
        "text": "Three",
        "correct": false,
        "feedback": "Chose Three. Took C's claim at face value. If C told the truth, C would not be a liar, so not all three are liars, a clash. C lies, and B's claim of \\(2\\) is the one that fits.",
        "misconceptionId": "G8-COUNTEREX:d1-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers puzzles about how many speakers are liars.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNTEREX:d1-A",
        "description": "Chose None",
        "rootCause": "Claim Accepted Without Checking It — Assumed everyone tells the truth because no statement had been tested.",
        "remediation": "If nobody lies, A's claim that exactly \\(1\\) is a liar would be false from a truth-teller, a clash."
      },
      {
        "misconceptionId": "G8-COUNT:d1-B",
        "description": "Chose One",
        "rootCause": "Counting Off-By-One — Counted the truth-tellers instead of the liars.",
        "remediation": "Only B tells the truth, and the other two, A and C, are liars, so the number of liars is \\(2\\)."
      },
      {
        "misconceptionId": "G8-COUNTEREX:d1-D",
        "description": "Chose Three",
        "rootCause": "Claim Accepted Without Checking It — Took C's claim at face value.",
        "remediation": "If C told the truth, C would not be a liar, so not all three are liars, a clash. C lies, and B's claim of \\(2\\) is the one that fits."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "question": "Which statement must be true whenever the statement given is true? Given: If a pupil is in the band, then the pupil can read music.",
    "options": [
      {
        "text": "If a pupil can read music, then the pupil is in the band",
        "correct": false,
        "feedback": "Chose If a pupil can read music, then the pupil is in the band. Swapped the two parts and treated the converse as the same statement; a pupil who can read music need not be in the band.",
        "misconceptionId": "G8-MUSTMAY:d2-A"
      },
      {
        "text": "If a pupil cannot read music, then the pupil is not in the band",
        "correct": true,
        "feedback": "Correct. Negating both parts and swapping them gives the contrapositive: if a pupil cannot read music, then the pupil is not in the band. It is true in every case where the given statement is true."
      },
      {
        "text": "If a pupil is not in the band, then the pupil cannot read music",
        "correct": false,
        "feedback": "Chose If a pupil is not in the band, then the pupil cannot read music. Negated both parts and left them where they were, which gives the inverse; a pupil who is not in the band may still be able to read music.",
        "misconceptionId": "G8-OVERLAP:d2-C"
      },
      {
        "text": "If a pupil cannot read music, then the pupil is in the band",
        "correct": false,
        "feedback": "Chose If a pupil cannot read music, then the pupil is in the band. Swapped the two parts and negated only the new if part; the given statement puts every pupil who cannot read music outside the band, so this statement says the opposite.",
        "misconceptionId": "G8-OVERLAP:d2-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the contrapositive of an if-then statement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MUSTMAY:d2-A",
        "description": "Chose If a pupil can read music, then the pupil is in the band",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — Swapped the two parts and treated the converse as the same statement; a pupil who can read music need not be in the band.",
        "remediation": "A statement must be true only if every case that fits the facts makes it true. If one allowed case breaks it, it only may be true."
      },
      {
        "misconceptionId": "G8-OVERLAP:d2-C",
        "description": "Chose If a pupil is not in the band, then the pupil cannot read music",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Negated both parts and left them where they were, which gives the inverse; a pupil who is not in the band may still be able to read music.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-OVERLAP:d2-D",
        "description": "Chose If a pupil cannot read music, then the pupil is in the band",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Swapped the two parts and negated only the new if part; the given statement puts every pupil who cannot read music outside the band, so this statement says the opposite.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "question": "Five runners finish a race with no ties. Which list shows exactly the positions in which C could finish? Given: A finished before B. Given: B finished before C. Given: D finished after C.",
    "options": [
      {
        "text": "3rd only",
        "correct": false,
        "feedback": "Chose 3rd only. Left E out of the race, so A, B, C and D filled the first four places in a fixed order. E can finish before C, so C could also be 4th.",
        "misconceptionId": "G8-INCOMPLETE:d3-A"
      },
      {
        "text": "3rd, 4th or 5th",
        "correct": false,
        "feedback": "Chose 3rd, 4th or 5th. Left out the fact that D finishes after C. That puts a runner behind C, so C cannot be 5th.",
        "misconceptionId": "G8-INCOMPLETE:d3-B"
      },
      {
        "text": "2nd, 3rd or 4th",
        "correct": false,
        "feedback": "Chose 2nd, 3rd or 4th. Counted only B ahead of C. A finishes before B, so A and B are both ahead of C, and C cannot be 2nd.",
        "misconceptionId": "G8-COUNT:d3-C"
      },
      {
        "text": "3rd or 4th",
        "correct": true,
        "feedback": "Correct. A and B finish before C, so C is 3rd or lower. D finishes after C, so C is 4th or higher, and E can sit before or after C, so C is 3rd or 4th."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers which positions a person can hold.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d3-A",
        "description": "Chose 3rd only",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left E out of the race, so A, B, C and D filled the first four places in a fixed order.",
        "remediation": "E can finish before C, so C could also be 4th."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d3-B",
        "description": "Chose 3rd, 4th or 5th",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the fact that D finishes after C.",
        "remediation": "That puts a runner behind C, so C cannot be 5th."
      },
      {
        "misconceptionId": "G8-COUNT:d3-C",
        "description": "Chose 2nd, 3rd or 4th",
        "rootCause": "Counting Off-By-One — Counted only B ahead of C.",
        "remediation": "A finishes before B, so A and B are both ahead of C, and C cannot be 2nd."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "question": "A table lists the matchsticks used by the first four patterns of a growing row, and the patterns go on in the same way. How many matchsticks does pattern \\(30\\) use? Terms: \\(1\\) | \\(7\\); \\(2\\) | \\(11\\); \\(3\\) | \\(15\\); \\(4\\) | \\(19\\)",
    "options": [
      {
        "text": "\\(123\\)",
        "correct": true,
        "feedback": "Correct. Each pattern adds \\(4\\), so the count is \\(4\\) times the pattern number plus \\(3\\) (pattern \\(1\\) gives \\(4 + 3\\), which is \\(7\\)). For pattern \\(30\\), \\(4 × 30 = 120\\) and \\(120 + 3\\), which is \\(123\\)."
      },
      {
        "text": "\\(120\\)",
        "correct": false,
        "feedback": "Chose \\(120\\). Multiplied the pattern number by the step, \\(30 × 4 = 120\\), and left out the constant \\(3\\) in \\(4 × 30 + 3\\). Pattern \\(1\\) gives \\(4 + 3\\), which is \\(7\\), so pattern \\(30\\) uses \\(123\\).",
        "misconceptionId": "G8-INCOMPLETE:d4-B"
      },
      {
        "text": "\\(116\\)",
        "correct": false,
        "feedback": "Chose \\(116\\). Found \\(29\\) steps of \\(4\\), \\(29 × 4 = 116\\), and gave that as the answer without the \\(7\\) matchsticks of pattern \\(1\\). Adding them, \\(7 + 116\\), which is \\(123\\).",
        "misconceptionId": "G8-INCOMPLETE:d4-C"
      },
      {
        "text": "\\(127\\)",
        "correct": false,
        "feedback": "Chose \\(127\\). Added the first count to \\(30\\) steps of \\(4\\) (\\(30 × 4 = 120\\), then \\(7 + 120\\), which is \\(127\\)), which is one step too many. Pattern \\(30\\) is \\(29\\) steps after pattern \\(1\\), so \\(7 + 29 × 4\\), which is \\(123\\).",
        "misconceptionId": "G8-MULTIPLES:d4-D"
      }
    ],
    "backward": "Stage 9 Chapter 9 covers the nth term of a linear sequence and using it to find a term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d4-B",
        "description": "Chose \\(120\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the pattern number by the step, \\(30 × 4 = 120\\), and left out the constant \\(3\\) in \\(4 × 30 + 3\\).",
        "remediation": "Pattern \\(1\\) gives \\(4 + 3\\), which is \\(7\\), so pattern \\(30\\) uses \\(123\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d4-C",
        "description": "Chose \\(116\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found \\(29\\) steps of \\(4\\), \\(29 × 4 = 116\\), and gave that as the answer without the \\(7\\) matchsticks of pattern \\(1\\).",
        "remediation": "Adding them, \\(7 + 116\\), which is \\(123\\)."
      },
      {
        "misconceptionId": "G8-MULTIPLES:d4-D",
        "description": "Chose \\(127\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Added the first count to \\(30\\) steps of \\(4\\) (\\(30 × 4 = 120\\), then \\(7 + 120\\), which is \\(127\\)), which is one step too many.",
        "remediation": "Pattern \\(30\\) is \\(29\\) steps after pattern \\(1\\), so \\(7 + 29 × 4\\), which is \\(123\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "question": "What is the greatest number below \\(100\\) that is a multiple of \\(8\\) and leaves remainder \\(3\\) when divided by \\(5\\)?",
    "options": [
      {
        "text": "\\(96\\)",
        "correct": false,
        "feedback": "Chose \\(96\\). Found the greatest multiple of \\(8\\) below \\(100\\), \\(96\\), and stopped, so the remainder condition was not tested. \\(96 ÷ 5\\) leaves remainder \\(1\\), not \\(3\\), so the next multiple down, \\(88\\), is tested.",
        "misconceptionId": "G8-COMPARE:d5-A"
      },
      {
        "text": "\\(98\\)",
        "correct": false,
        "feedback": "Chose \\(98\\). Found the greatest number below \\(100\\) that leaves remainder \\(3\\) on division by \\(5\\), which is \\(98\\), and did not test the multiple of \\(8\\). \\(98 ÷ 8\\) leaves remainder \\(2\\), so \\(98\\) is not a multiple of \\(8\\).",
        "misconceptionId": "G8-COMPARE:d5-B"
      },
      {
        "text": "\\(88\\)",
        "correct": true,
        "feedback": "Correct. The multiples of \\(8\\) from the top are \\(96\\), \\(88\\), \\(80\\). \\(96\\) leaves remainder \\(1\\) on division by \\(5\\), but \\(88\\) leaves remainder \\(3\\) because \\(85 + 3\\), which is \\(88\\). So \\(88\\)."
      },
      {
        "text": "\\(75\\)",
        "correct": false,
        "feedback": "Chose \\(75\\). Swapped the conditions: \\(75\\) is a multiple of \\(5\\) that leaves remainder \\(3\\) on division by \\(8\\). The question asks for a multiple of \\(8\\) that leaves remainder \\(3\\) on division by \\(5\\), which is \\(88\\).",
        "misconceptionId": "G8-SWAP:d5-D"
      }
    ],
    "backward": "Grade \\(8\\) Chapter N1, multiples and remainders; the greatest or least number meeting remainder conditions is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers extremal divisibility.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPARE:d5-A",
        "description": "Chose \\(96\\)",
        "rootCause": "Values Not Actually Compared — Found the greatest multiple of \\(8\\) below \\(100\\), \\(96\\), and stopped, so the remainder condition was not tested.",
        "remediation": "\\(96 ÷ 5\\) leaves remainder \\(1\\), not \\(3\\), so the next multiple down, \\(88\\), is tested."
      },
      {
        "misconceptionId": "G8-COMPARE:d5-B",
        "description": "Chose \\(98\\)",
        "rootCause": "Values Not Actually Compared — Found the greatest number below \\(100\\) that leaves remainder \\(3\\) on division by \\(5\\), which is \\(98\\), and did not test the multiple of \\(8\\).",
        "remediation": "\\(98 ÷ 8\\) leaves remainder \\(2\\), so \\(98\\) is not a multiple of \\(8\\)."
      },
      {
        "misconceptionId": "G8-SWAP:d5-D",
        "description": "Chose \\(75\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the conditions: \\(75\\) is a multiple of \\(5\\) that leaves remainder \\(3\\) on division by \\(8\\).",
        "remediation": "The question asks for a multiple of \\(8\\) that leaves remainder \\(3\\) on division by \\(5\\), which is \\(88\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis of deduction and patterns",
    "question": "A pattern adds \\(6\\) each time. Its first term is a whole number from \\(1\\) to \\(12\\), and exactly one of the three statements about the first term is true. What is the 10th term? Given: P says: The first term is a multiple of \\(5\\). Given: Q says: The first term is less than \\(10\\). Given: R says: The first term is less than \\(12\\).",
    "options": [
      {
        "text": "\\(63\\)",
        "correct": false,
        "feedback": "Chose \\(63\\). Took the first term as \\(9\\), so Q is true, but R is also true then. Two statements are true, not exactly one. The first term is \\(11\\), and \\(11 + 9 × 6 = 65\\).",
        "misconceptionId": "G8-NTHRULE:d6-A"
      },
      {
        "text": "\\(71\\)",
        "correct": false,
        "feedback": "Chose \\(71\\). Added \\(6\\) ten times from \\(11\\), \\(11 + 10 × 6 = 71\\), which is the 11th term. The 10th term has nine additions: \\(11 + 54 = 65\\).",
        "misconceptionId": "G8-WRONGOP:d6-B"
      },
      {
        "text": "\\(64\\)",
        "correct": false,
        "feedback": "Chose \\(64\\). Took the first term as \\(10\\), so P and R are both true, and used \\(10 + 9 × 6 = 64\\). Exactly one statement must be true, so the first term is \\(11\\) and \\(11 + 54 = 65\\).",
        "misconceptionId": "G8-OVERLAP:d6-C"
      },
      {
        "text": "\\(65\\)",
        "correct": true,
        "feedback": "Correct. Any first term below \\(10\\) makes both Q and R true, the first term \\(10\\) makes P and R true, and \\(12\\) makes none true. Only \\(11\\) makes exactly one statement true, R. The 10th term is \\(11 + 9 × 6 = 65\\)."
      }
    ],
    "backward": "Earlier in this chapter exactly-one-true statements and an arithmetic pattern were each met; Stage 9 Chapter 9 covers term-to-term rules and the nth term of a linear pattern; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers deduction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-NTHRULE:d6-A",
        "description": "Chose \\(63\\)",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Took the first term as \\(9\\), so Q is true, but R is also true then.",
        "remediation": "Two statements are true, not exactly one. The first term is \\(11\\), and \\(11 + 9 × 6 = 65\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d6-B",
        "description": "Chose \\(71\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(6\\) ten times from \\(11\\), \\(11 + 10 × 6 = 71\\), which is the 11th term.",
        "remediation": "The 10th term has nine additions: \\(11 + 54 = 65\\)."
      },
      {
        "misconceptionId": "G8-OVERLAP:d6-C",
        "description": "Chose \\(64\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the first term as \\(10\\), so P and R are both true, and used \\(10 + 9 × 6 = 64\\).",
        "remediation": "Exactly one statement must be true, so the first term is \\(11\\) and \\(11 + 54 = 65\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Statement puzzles",
    "question": "Four people A, B, C and D are each a truth-teller or a liar. Which ONE of them is a liar? Given: A says: B and I are different kinds. Given: B says: A is a liar. Given: C says: B is a liar. Given: D says: A and C are the same kind.",
    "options": [
      {
        "text": "B",
        "correct": true,
        "feedback": "Correct. If B told the truth, A would be a liar, and then A's statement \"B and I are different kinds\" would be true, which a liar cannot say. So B is a liar. Then A, C and D all fit as truth-tellers."
      },
      {
        "text": "A",
        "correct": false,
        "feedback": "Chose A. Read B's statement \"A is a liar\" as true, which would make A the liar. But if B tells the truth, B and A differ in kind, so A would be a liar saying something true, a clash. B lies.",
        "misconceptionId": "G8-COUNTEREX:d7-B"
      },
      {
        "text": "C",
        "correct": false,
        "feedback": "Chose C. Picked C because C accuses B, the speaker who sounds most suspicious. If B is a liar, C's accusation is true, so C tells the truth.",
        "misconceptionId": "G8-OTHER:d7-C"
      },
      {
        "text": "D",
        "correct": false,
        "feedback": "Chose D. Tested A, B and C and chose D as the speaker left over, without testing D's own statement. D says A and C are the same kind, and both are truth-tellers, so D tells the truth.",
        "misconceptionId": "G8-INCOMPLETE:d7-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers knights and knaves.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNTEREX:d7-B",
        "description": "Chose A",
        "rootCause": "Claim Accepted Without Checking It — Read B's statement \"A is a liar\" as true, which would make A the liar.",
        "remediation": "But if B tells the truth, B and A differ in kind, so A would be a liar saying something true, a clash. B lies."
      },
      {
        "misconceptionId": "G8-OTHER:d7-C",
        "description": "Chose C",
        "rootCause": "Not Yet Grouped (Grade 8) — Picked C because C accuses B, the speaker who sounds most suspicious.",
        "remediation": "If B is a liar, C's accusation is true, so C tells the truth."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d7-D",
        "description": "Chose D",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tested A, B and C and chose D as the speaker left over, without testing D's own statement.",
        "remediation": "D says A and C are the same kind, and both are truth-tellers, so D tells the truth."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "question": "Which number shows that the converse of the statement given is false? Given: If a number is a multiple of \\(10\\), then it is a multiple of \\(5\\).",
    "options": [
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Picked a number that is not a multiple of \\(5\\), so the if part of the converse fails; such a number says nothing about the converse.",
        "misconceptionId": "G8-MUSTMAY:d8-A"
      },
      {
        "text": "\\(85\\)",
        "correct": true,
        "feedback": "Correct. The converse is: if a number is a multiple of \\(5\\), then it is a multiple of \\(10\\). \\(85 = 5 × 17\\) is a multiple of \\(5\\), and \\(85\\) is not a multiple of \\(10\\), so it breaks the converse."
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). Checked that \\(60\\) is a multiple of \\(5\\) and stopped before testing the then part; \\(60\\) is a multiple of \\(10\\), so it satisfies the converse and does not break it.",
        "misconceptionId": "G8-MULTIPLES:d8-C"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Picked a multiple of \\(10\\), the if part of the given statement, which is also a multiple of \\(5\\); for the converse it satisfies both parts, so it cannot show that the converse is false.",
        "misconceptionId": "G8-OVERLAP:d8-D"
      }
    ],
    "backward": "Chapter N1, multiples and divisibility; extended here beyond Stage 9 to a converse and the number that breaks it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MUSTMAY:d8-A",
        "description": "Chose \\(14\\)",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — Picked a number that is not a multiple of \\(5\\), so the if part of the converse fails; such a number says nothing about the converse.",
        "remediation": "A statement must be true only if every case that fits the facts makes it true. If one allowed case breaks it, it only may be true."
      },
      {
        "misconceptionId": "G8-MULTIPLES:d8-C",
        "description": "Chose \\(60\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Checked that \\(60\\) is a multiple of \\(5\\) and stopped before testing the then part; \\(60\\) is a multiple of \\(10\\), so it satisfies the converse and does not break it.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G8-OVERLAP:d8-D",
        "description": "Chose \\(30\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Picked a multiple of \\(10\\), the if part of the given statement, which is also a multiple of \\(5\\); for the converse it satisfies both parts, so it cannot show that the converse is false.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "question": "Four teams play each other once. A win scores three points, a draw one point and a loss none. One result is missing. How many points does D have? Given: A beat B. Given: A beat C. Given: A beat D. Given: B beat C. Given: C drew with D. Given: B drew exactly one of its games.",
    "options": [
      {
        "text": "\\(2\\)",
        "correct": true,
        "feedback": "Correct. B lost to A and beat C, so its one draw is the missing game against D. D lost to A, drew with C and drew with B, so D has \\(0 + 1 + 1\\), which is \\(2\\), points."
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). Left the missing game out, so D was given only the draw with C. B drew exactly one game, which has to be the missing one against D, so D also gets \\(1\\) point from it.",
        "misconceptionId": "G8-INCOMPLETE:d9-B"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Read the games D played, \\(3\\), as its points. D lost to A and drew twice, so D has \\(0 + 1 + 1\\), which is \\(2\\), points.",
        "misconceptionId": "G8-DOUBLE:d9-C"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Scored both draws as wins, \\(3 + 3 + 0\\), which is \\(6\\). A draw scores one point, so D has \\(0 + 1 + 1\\), which is \\(2\\), points.",
        "misconceptionId": "G8-OVERLAP:d9-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers completing a round-robin table.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d9-B",
        "description": "Chose \\(1\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left the missing game out, so D was given only the draw with C.",
        "remediation": "B drew exactly one game, which has to be the missing one against D, so D also gets \\(1\\) point from it."
      },
      {
        "misconceptionId": "G8-DOUBLE:d9-C",
        "description": "Chose \\(3\\)",
        "rootCause": "Number Counted Twice or Left Out — Read the games D played, \\(3\\), as its points.",
        "remediation": "D lost to A and drew twice, so D has \\(0 + 1 + 1\\), which is \\(2\\), points."
      },
      {
        "misconceptionId": "G8-OVERLAP:d9-D",
        "description": "Chose \\(6\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Scored both draws as wins, \\(3 + 3 + 0\\), which is \\(6\\).",
        "remediation": "A draw scores one point, so D has \\(0 + 1 + 1\\), which is \\(2\\), points."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "question": "In a number pattern, the gaps between neighbouring terms rise by the same amount each time. What is the 8th term? Terms: \\(5\\), \\(6\\), \\(8\\), \\(11\\)",
    "options": [
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). Kept the last gap of \\(3\\) for every step, \\(11 + 4 × 3\\), which is \\(23\\). The gaps keep rising, \\(4\\), \\(5\\), \\(6\\), \\(7\\), so the 8th term is \\(33\\).",
        "misconceptionId": "G8-RULE:d10-A"
      },
      {
        "text": "\\(33\\)",
        "correct": true,
        "feedback": "Correct. The gaps are \\(1\\), \\(2\\), \\(3\\), so they rise by \\(1\\) and the next gaps are \\(4\\), \\(5\\), \\(6\\), \\(7\\). Adding them in turn to \\(11\\) gives \\(15\\), \\(20\\), \\(26\\) and \\(33\\), so the 8th term is \\(33\\)."
      },
      {
        "text": "\\(41\\)",
        "correct": false,
        "feedback": "Chose \\(41\\). Went one term too far and gave the 9th term, \\(33 + 8\\), which is \\(41\\). The 8th term ends the gaps \\(4\\), \\(5\\), \\(6\\), \\(7\\), which is \\(33\\).",
        "misconceptionId": "G8-POSITION:d10-C"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Used the rise in the gaps, \\(1\\), as if it were the gap, and added it \\(4\\) times, \\(11 + 4 × 1\\), which is \\(15\\). The gaps themselves grow, \\(4\\), \\(5\\), \\(6\\), \\(7\\), so the 8th term is \\(33\\).",
        "misconceptionId": "G8-WRONGOP:d10-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a constant second difference.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RULE:d10-A",
        "description": "Chose \\(23\\)",
        "rootCause": "Sequence Rule Misread — Kept the last gap of \\(3\\) for every step, \\(11 + 4 × 3\\), which is \\(23\\).",
        "remediation": "The gaps keep rising, \\(4\\), \\(5\\), \\(6\\), \\(7\\), so the 8th term is \\(33\\)."
      },
      {
        "misconceptionId": "G8-POSITION:d10-C",
        "description": "Chose \\(41\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Went one term too far and gave the 9th term, \\(33 + 8\\), which is \\(41\\).",
        "remediation": "The 8th term ends the gaps \\(4\\), \\(5\\), \\(6\\), \\(7\\), which is \\(33\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d10-D",
        "description": "Chose \\(15\\)",
        "rootCause": "Wrong Operation Substituted — Used the rise in the gaps, \\(1\\), as if it were the gap, and added it \\(4\\) times, \\(11 + 4 × 1\\), which is \\(15\\).",
        "remediation": "The gaps themselves grow, \\(4\\), \\(5\\), \\(6\\), \\(7\\), so the 8th term is \\(33\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "question": "Eight lamps are in a row and \\(5\\) are on. Each move flips exactly two lamps, from on to off or from off to on. Which statement about making all eight lamps off is true?",
    "options": [
      {
        "text": "Yes, because the number of lamps on changes by \\(2\\) on every move",
        "correct": false,
        "feedback": "Chose Yes, because the number of lamps on changes by \\(2\\) on every move. Assumed the number of lamps on goes down by \\(2\\) on every move. A move can also leave it unchanged or add \\(2\\), and the number stays odd, so \\(0\\) lamps on is impossible.",
        "misconceptionId": "G8-INCOMPLETE:d11-A"
      },
      {
        "text": "No, because the number of lamps on is always even",
        "correct": false,
        "feedback": "Chose No, because the number of lamps on is always even. Assumed the number on is always even, but it starts at \\(5\\), which is odd, so it stays odd. \\(0\\) is even, so all off is impossible.",
        "misconceptionId": "G8-PARITY:d11-B"
      },
      {
        "text": "Yes, because each move can turn two lit lamps off",
        "correct": false,
        "feedback": "Chose Yes, because each move can turn two lit lamps off. Looked only at one move that turns off two lit lamps. Other moves turn two lamps on or change one of each, so the number on can stay at \\(5\\) or rise, and it stays odd, so all off is impossible.",
        "misconceptionId": "G8-INCOMPLETE:d11-C"
      },
      {
        "text": "No, because the number of lamps on is always odd",
        "correct": true,
        "feedback": "Correct. A move flips two lamps, so the number on goes up by \\(2\\), down by \\(2\\) or stays the same. That never changes odd to even, \\(5\\) is odd, and all off means \\(0\\) on, which is even."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers invariant reasoning.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d11-A",
        "description": "Chose Yes, because the number of lamps on changes by \\(2\\) on every move",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Assumed the number of lamps on goes down by \\(2\\) on every move.",
        "remediation": "A move can also leave it unchanged or add \\(2\\), and the number stays odd, so \\(0\\) lamps on is impossible."
      },
      {
        "misconceptionId": "G8-PARITY:d11-B",
        "description": "Chose No, because the number of lamps on is always even",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Assumed the number on is always even, but it starts at \\(5\\), which is odd, so it stays odd.",
        "remediation": "\\(0\\) is even, so all off is impossible."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d11-C",
        "description": "Chose Yes, because each move can turn two lit lamps off",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Looked only at one move that turns off two lit lamps.",
        "remediation": "Other moves turn two lamps on or change one of each, so the number on can stay at \\(5\\) or rise, and it stays odd, so all off is impossible."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis of deduction and patterns",
    "question": "A win scores \\(3\\) points and a draw \\(1\\). Which if-then claim is true for every team in the table? Table: Team, Won, Drawn, Points | A, \\(3\\), \\(1\\), \\(10\\) | B, \\(2\\), \\(2\\), \\(8\\) | C, \\(2\\), \\(0\\), \\(6\\) | D, \\(1\\), \\(3\\), \\(6\\)",
    "options": [
      {
        "text": "If a team has at least \\(6\\) points, then it has won at least \\(2\\) games",
        "correct": false,
        "feedback": "Chose If a team has at least \\(6\\) points, then it has won at least \\(2\\) games. Used the converse, which swaps the two parts. Team D has \\(6\\) points but has won only \\(1\\) game, so the claim fails for team D. The one-way claim from wins to points is the one that holds.",
        "misconceptionId": "G8-SWAP:d12-A"
      },
      {
        "text": "If a team has drawn at least \\(2\\) games, then it has won at least \\(2\\) games",
        "correct": false,
        "feedback": "Chose If a team has drawn at least \\(2\\) games, then it has won at least \\(2\\) games. Linked drawing with winning. Team B drew \\(2\\) and won \\(2\\), but team D drew \\(3\\) and won only \\(1\\), so the claim fails for team D. Only the claim from wins to points holds for every team.",
        "misconceptionId": "G8-PATHS:d12-B"
      },
      {
        "text": "If a team has won at least \\(2\\) games, then it has at least \\(6\\) points",
        "correct": true,
        "feedback": "Correct. Check every team that has won at least \\(2\\) games: team A has \\(10\\) points, team B has \\(8\\) and team C has \\(6\\), and all are at least \\(6\\). Team D has won only \\(1\\) game, so it is not tested, and the claim holds for every team."
      },
      {
        "text": "If a team has fewer than \\(8\\) points, then it has drawn no games",
        "correct": false,
        "feedback": "Chose If a team has fewer than \\(8\\) points, then it has drawn no games. Checked only team C, which has fewer than \\(8\\) points and drew no games. Team D also has fewer than \\(8\\) points, \\(6\\), but it drew \\(3\\) games, so the claim fails for team D.",
        "misconceptionId": "G8-OVERLAP:d12-D"
      }
    ],
    "backward": "Earlier in this chapter a table of results and an if-then claim and its converse were each met; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers conditional claims.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SWAP:d12-A",
        "description": "Chose If a team has at least \\(6\\) points, then it has won at least \\(2\\) games",
        "rootCause": "Values Swapped (Order Confused) — Used the converse, which swaps the two parts.",
        "remediation": "Team D has \\(6\\) points but has won only \\(1\\) game, so the claim fails for team D. The one-way claim from wins to points is the one that holds."
      },
      {
        "misconceptionId": "G8-PATHS:d12-B",
        "description": "Chose If a team has drawn at least \\(2\\) games, then it has won at least \\(2\\) games",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Linked drawing with winning.",
        "remediation": "Team B drew \\(2\\) and won \\(2\\), but team D drew \\(3\\) and won only \\(1\\), so the claim fails for team D. Only the claim from wins to points holds for every team."
      },
      {
        "misconceptionId": "G8-OVERLAP:d12-D",
        "description": "Chose If a team has fewer than \\(8\\) points, then it has drawn no games",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Checked only team C, which has fewer than \\(8\\) points and drew no games.",
        "remediation": "Team D also has fewer than \\(8\\) points, \\(6\\), but it drew \\(3\\) games, so the claim fails for team D."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Statement puzzles",
    "question": "A secret whole number is between \\(1\\) and \\(60\\). Can all four statements about it be true together? If not, which two statements conflict? Given: Statement \\(1\\): The number is a multiple of \\(7\\). Given: Statement \\(2\\): The number is even. Given: Statement \\(3\\): The number is at least \\(15\\) and at most \\(20\\). Given: Statement \\(4\\): The number is a multiple of \\(3\\).",
    "options": [
      {
        "text": "No, statements \\(1\\) and \\(2\\) conflict",
        "correct": false,
        "feedback": "Chose No, statements \\(1\\) and \\(2\\) conflict. Treated every multiple of \\(7\\) as odd, so it could not be even. But \\(14\\) is a multiple of \\(7\\) and is even, so statements \\(1\\) and \\(2\\) can both be true.",
        "misconceptionId": "G8-PARITY:d13-A"
      },
      {
        "text": "No, statements \\(2\\) and \\(4\\) conflict",
        "correct": false,
        "feedback": "Chose No, statements \\(2\\) and \\(4\\) conflict. Thought \"even\" and \"a multiple of \\(3\\)\" cannot meet because neither is a multiple of the other. But \\(6\\) is even and a multiple of \\(3\\), so statements \\(2\\) and \\(4\\) can both be true.",
        "misconceptionId": "G8-OVERLAP:d13-B"
      },
      {
        "text": "Yes, all four can be true",
        "correct": false,
        "feedback": "Chose Yes, all four can be true. Checked that each statement can be true on its own and stopped. The multiples of \\(7\\) up to \\(60\\) are \\(7\\), \\(14\\), \\(21\\) and so on, and none is between \\(15\\) and \\(20\\), so statements \\(1\\) and \\(3\\) conflict.",
        "misconceptionId": "G8-CASEWORK:d13-C"
      },
      {
        "text": "No, statements \\(1\\) and \\(3\\) conflict",
        "correct": true,
        "feedback": "Correct. The multiples of \\(7\\) up to \\(60\\) are \\(7\\), \\(14\\), \\(21\\), \\(28\\) and so on, and none is between \\(15\\) and \\(20\\). So statements \\(1\\) and \\(3\\) conflict. Every other pair has a number that fits both."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers checking whether statements can all be true.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PARITY:d13-A",
        "description": "Chose No, statements \\(1\\) and \\(2\\) conflict",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Treated every multiple of \\(7\\) as odd, so it could not be even.",
        "remediation": "But \\(14\\) is a multiple of \\(7\\) and is even, so statements \\(1\\) and \\(2\\) can both be true."
      },
      {
        "misconceptionId": "G8-OVERLAP:d13-B",
        "description": "Chose No, statements \\(2\\) and \\(4\\) conflict",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Thought \"even\" and \"a multiple of \\(3\\)\" cannot meet because neither is a multiple of the other.",
        "remediation": "But \\(6\\) is even and a multiple of \\(3\\), so statements \\(2\\) and \\(4\\) can both be true."
      },
      {
        "misconceptionId": "G8-CASEWORK:d13-C",
        "description": "Chose Yes, all four can be true",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Checked that each statement can be true on its own and stopped.",
        "remediation": "The multiples of \\(7\\) up to \\(60\\) are \\(7\\), \\(14\\), \\(21\\) and so on, and none is between \\(15\\) and \\(20\\), so statements \\(1\\) and \\(3\\) conflict."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "question": "For every whole number from \\(1\\) to \\(50\\), which ONE statement is always true?",
    "options": [
      {
        "text": "If a number is a multiple of \\(4\\) and of \\(6\\), then it is a multiple of \\(24\\)",
        "correct": false,
        "feedback": "Chose If a number is a multiple of \\(4\\) and of \\(6\\), then it is a multiple of \\(24\\). Multiplied \\(4 × 6 = 24\\) to find the numbers that are multiples of both; \\(12\\) is a multiple of \\(4\\) and of \\(6\\) and is not a multiple of \\(24\\), so the statement fails.",
        "misconceptionId": "G8-OVERLAP:d14-A"
      },
      {
        "text": "If a number is a multiple of \\(12\\), then it is a multiple of \\(8\\)",
        "correct": false,
        "feedback": "Chose If a number is a multiple of \\(12\\), then it is a multiple of \\(8\\). Tried only \\(24\\), which is a multiple of \\(12\\) and of \\(8\\), and accepted the statement; \\(12\\) is a multiple of \\(12\\) and is not a multiple of \\(8\\), so it fails.",
        "misconceptionId": "G8-ALWAYSTRUE:d14-B"
      },
      {
        "text": "If a number is a multiple of \\(4\\) and of \\(6\\), then it is a multiple of \\(12\\)",
        "correct": true,
        "feedback": "Correct. The numbers from \\(1\\) to \\(50\\) that are multiples of both \\(4\\) and \\(6\\) are \\(12\\), \\(24\\), \\(36\\) and \\(48\\), and each is a multiple of \\(12\\), so no number breaks the statement."
      },
      {
        "text": "If a number is a multiple of \\(4\\) or of \\(6\\), then it is a multiple of \\(12\\)",
        "correct": false,
        "feedback": "Chose If a number is a multiple of \\(4\\) or of \\(6\\), then it is a multiple of \\(12\\). Read and as or, which lets in \\(4\\), a multiple of \\(4\\) that is not a multiple of \\(12\\), so the statement fails.",
        "misconceptionId": "G8-COUNTEREX:d14-D"
      }
    ],
    "backward": "Chapter N1, multiples and divisibility; extended here beyond Stage 9 to deciding which statement about multiples is always true.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:d14-A",
        "description": "Chose If a number is a multiple of \\(4\\) and of \\(6\\), then it is a multiple of \\(24\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Multiplied \\(4 × 6 = 24\\) to find the numbers that are multiples of both; \\(12\\) is a multiple of \\(4\\) and of \\(6\\) and is not a multiple of \\(24\\), so the statement fails.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-ALWAYSTRUE:d14-B",
        "description": "Chose If a number is a multiple of \\(12\\), then it is a multiple of \\(8\\)",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Tried only \\(24\\), which is a multiple of \\(12\\) and of \\(8\\), and accepted the statement; \\(12\\) is a multiple of \\(12\\) and is not a multiple of \\(8\\), so it fails.",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G8-COUNTEREX:d14-D",
        "description": "Chose If a number is a multiple of \\(4\\) or of \\(6\\), then it is a multiple of \\(12\\)",
        "rootCause": "Claim Accepted Without Checking It — Read and as or, which lets in \\(4\\), a multiple of \\(4\\) that is not a multiple of \\(12\\), so the statement fails.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "question": "Three pupils A, B and C sit in seats \\(1\\), \\(2\\) and \\(3\\), one pupil in each seat. Each drinks a different one of tea, milk and juice. Which statement is true? Given: A does not sit in seat \\(2\\). Given: C sits in seat \\(3\\). Given: The tea drinker sits in seat \\(1\\). Given: The juice drinker does not sit in seat \\(2\\).",
    "options": [
      {
        "text": "B drinks milk",
        "correct": true,
        "feedback": "Correct. C is in seat \\(3\\) and A is not in seat \\(2\\), so A has seat \\(1\\) and B has seat \\(2\\). The tea drinker has seat \\(1\\), so A drinks tea. The juice drinker is not in seat \\(2\\), so B drinks milk."
      },
      {
        "text": "B drinks juice",
        "correct": false,
        "feedback": "Chose B drinks juice. Read \"the juice drinker does not sit in seat \\(2\\)\" as \"the juice drinker sits in seat \\(2\\)\", which gives juice to B. The clue rules seat \\(2\\) out for juice, and B has seat \\(2\\), so B drinks milk.",
        "misconceptionId": "G8-CLUEREV:d15-B"
      },
      {
        "text": "A drinks juice",
        "correct": false,
        "feedback": "Chose A drinks juice. Left the tea-drinker clue unused, so A looked free to take juice. The tea drinker sits in seat \\(1\\) and A has seat \\(1\\), so A drinks tea.",
        "misconceptionId": "G8-CLUEREV:d15-C"
      },
      {
        "text": "C drinks tea",
        "correct": false,
        "feedback": "Chose C drinks tea. Copied seat \\(3\\) into the tea clue, so the tea drinker became C. The tea drinker sits in seat \\(1\\), which is A's seat, so A drinks tea.",
        "misconceptionId": "G8-CLUEREV:d15-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a grid of two attributes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CLUEREV:d15-B",
        "description": "Chose B drinks juice",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read \"the juice drinker does not sit in seat \\(2\\)\" as \"the juice drinker sits in seat \\(2\\)\", which gives juice to B.",
        "remediation": "The clue rules seat \\(2\\) out for juice, and B has seat \\(2\\), so B drinks milk."
      },
      {
        "misconceptionId": "G8-CLUEREV:d15-C",
        "description": "Chose A drinks juice",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Left the tea-drinker clue unused, so A looked free to take juice.",
        "remediation": "The tea drinker sits in seat \\(1\\) and A has seat \\(1\\), so A drinks tea."
      },
      {
        "misconceptionId": "G8-CLUEREV:d15-D",
        "description": "Chose C drinks tea",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Copied seat \\(3\\) into the tea clue, so the tea drinker became C.",
        "remediation": "The tea drinker sits in seat \\(1\\), which is A's seat, so A drinks tea."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "question": "Each term of a pattern is the sum of the two terms before it. The first two terms are \\(1\\) and \\(7\\). What is the 8th term?",
    "options": [
      {
        "text": "\\(43\\)",
        "correct": false,
        "feedback": "Chose \\(43\\). Added the first gap of \\(6\\) each time, \\(1 + 7 × 6\\), which is \\(43\\), as if the pattern went up by the same amount. Each term is the sum of the two before it, so the 8th term is \\(99\\).",
        "misconceptionId": "G8-RULE:d16-A"
      },
      {
        "text": "\\(99\\)",
        "correct": true,
        "feedback": "Correct. Each term is the sum of the two before it, so the terms are \\(1\\), \\(7\\), \\(8\\), \\(15\\), \\(23\\), \\(38\\), \\(61\\) and \\(99\\). The last sum is \\(38 + 61\\), which is \\(99\\)."
      },
      {
        "text": "\\(160\\)",
        "correct": false,
        "feedback": "Chose \\(160\\). Went one term too far: after the 8th term, \\(99\\), the next sum is \\(61 + 99\\), which is \\(160\\), which is the 9th term. The 8th term is \\(99\\).",
        "misconceptionId": "G8-POSITION:d16-C"
      },
      {
        "text": "\\(61\\)",
        "correct": false,
        "feedback": "Chose \\(61\\). Stopped one term early, at the 7th term, \\(61\\). One more sum gives \\(38 + 61\\), which is \\(99\\).",
        "misconceptionId": "G8-OTHER:d16-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a stated recurrence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RULE:d16-A",
        "description": "Chose \\(43\\)",
        "rootCause": "Sequence Rule Misread — Added the first gap of \\(6\\) each time, \\(1 + 7 × 6\\), which is \\(43\\), as if the pattern went up by the same amount.",
        "remediation": "Each term is the sum of the two before it, so the 8th term is \\(99\\)."
      },
      {
        "misconceptionId": "G8-POSITION:d16-C",
        "description": "Chose \\(160\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Went one term too far: after the 8th term, \\(99\\), the next sum is \\(61 + 99\\), which is \\(160\\), which is the 9th term.",
        "remediation": "The 8th term is \\(99\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d16-D",
        "description": "Chose \\(61\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Stopped one term early, at the 7th term, \\(61\\).",
        "remediation": "One more sum gives \\(38 + 61\\), which is \\(99\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "question": "A bag holds \\(8\\) red, \\(7\\) blue, \\(6\\) green, \\(5\\) yellow and \\(1\\) white counter. How many counters must be taken without looking to be sure of three of the same colour?",
    "options": [
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Found the worst case, \\(2\\) red, \\(2\\) blue, \\(2\\) green, \\(2\\) yellow and the \\(1\\) white, which is \\(9\\) counters, and stopped. Those \\(9\\) still have no three of a colour, so one more is needed: \\(9 + 1\\), which is \\(10\\).",
        "misconceptionId": "G8-CASEWORK:d17-A"
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). Let the worst case hold \\(2\\) of every colour, \\(2 × 5 = 10\\), but there is only \\(1\\) white counter. The worst case is \\(9\\) counters, and one more makes \\(10\\).",
        "misconceptionId": "G8-CASEWORK:d17-B"
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Counted three of each of the four big colours, \\(3 × 4 = 12\\), but \\(3\\) of a colour is already what is wanted. The worst case has at most \\(2\\) of each, so \\(9\\) counters, and one more makes \\(10\\).",
        "misconceptionId": "G8-REPEATRULE:d17-C"
      },
      {
        "text": "\\(10\\)",
        "correct": true,
        "feedback": "Correct. The worst case takes \\(2\\) of each of the four big colours, \\(2 × 4 = 8\\), and the only white counter, \\(8 + 1\\), which is \\(9\\). One more counter must give three of a colour, so \\(9 + 1\\), which is \\(10\\)."
      }
    ],
    "backward": "Grade \\(8\\) Chapter E1, listing a small case systematically; the fewest picks that guarantee a result is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers worst-case reasoning.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CASEWORK:d17-A",
        "description": "Chose \\(9\\)",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Found the worst case, \\(2\\) red, \\(2\\) blue, \\(2\\) green, \\(2\\) yellow and the \\(1\\) white, which is \\(9\\) counters, and stopped.",
        "remediation": "Those \\(9\\) still have no three of a colour, so one more is needed: \\(9 + 1\\), which is \\(10\\)."
      },
      {
        "misconceptionId": "G8-CASEWORK:d17-B",
        "description": "Chose \\(11\\)",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Let the worst case hold \\(2\\) of every colour, \\(2 × 5 = 10\\), but there is only \\(1\\) white counter.",
        "remediation": "The worst case is \\(9\\) counters, and one more makes \\(10\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:d17-C",
        "description": "Chose \\(13\\)",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Counted three of each of the four big colours, \\(3 × 4 = 12\\), but \\(3\\) of a colour is already what is wanted.",
        "remediation": "The worst case has at most \\(2\\) of each, so \\(9\\) counters, and one more makes \\(10\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis of deduction and patterns",
    "question": "Four teams play each other once. A win scores \\(3\\) points, a draw \\(1\\) and a loss \\(0\\). The four final totals are four consecutive whole numbers. How many points does the top team have?",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Assumed every game has a winner, so the total is \\(18\\) and the totals are \\(3\\), \\(4\\), \\(5\\), \\(6\\). But with no draws every total is a multiple of \\(3\\), so \\(4\\) cannot appear. The draws change the total to \\(14\\) and the top team has \\(5\\) points.",
        "misconceptionId": "G8-PROBTOTAL:d18-A"
      },
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. There are \\(6\\) games. A decided game gives \\(3\\) points and a draw gives \\(2\\), so the total is \\(18\\) minus the number of draws. Four consecutive totals starting at a add to \\(4a + 6\\), and \\(4a + 6 = 18\\) minus the draws forces \\(0\\) or \\(4\\) draws. With \\(0\\) draws every total is a multiple of \\(3\\), which cannot be consecutive, so there were \\(4\\) draws, \\(a = 2\\) and the totals are \\(2\\), \\(3\\), \\(4\\), \\(5\\). The top team has \\(5\\) points."
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Took the totals as \\(0\\), \\(3\\), \\(6\\), \\(9\\), the multiples of \\(3\\). Those are not consecutive numbers. Consecutive totals add to \\(4a + 6\\) and the games force a total of \\(14\\), so the totals are \\(2\\), \\(3\\), \\(4\\), \\(5\\).",
        "misconceptionId": "G8-PROBTOTAL:d18-C"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Gave the number of drawn games, which is \\(4\\), instead of the top team’s points. The totals are \\(2\\), \\(3\\), \\(4\\), \\(5\\), so the top team has \\(5\\) points.",
        "misconceptionId": "G8-WRONGOP:d18-D"
      }
    ],
    "backward": "Earlier in this chapter a round-robin points total and a pattern of consecutive terms were each met; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers round-robin tables.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PROBTOTAL:d18-A",
        "description": "Chose \\(6\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Assumed every game has a winner, so the total is \\(18\\) and the totals are \\(3\\), \\(4\\), \\(5\\), \\(6\\).",
        "remediation": "But with no draws every total is a multiple of \\(3\\), so \\(4\\) cannot appear. The draws change the total to \\(14\\) and the top team has \\(5\\) points."
      },
      {
        "misconceptionId": "G8-PROBTOTAL:d18-C",
        "description": "Chose \\(9\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Took the totals as \\(0\\), \\(3\\), \\(6\\), \\(9\\), the multiples of \\(3\\).",
        "remediation": "Those are not consecutive numbers. Consecutive totals add to \\(4a + 6\\) and the games force a total of \\(14\\), so the totals are \\(2\\), \\(3\\), \\(4\\), \\(5\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d18-D",
        "description": "Chose \\(4\\)",
        "rootCause": "Wrong Operation Substituted — Gave the number of drawn games, which is \\(4\\), instead of the top team’s points.",
        "remediation": "The totals are \\(2\\), \\(3\\), \\(4\\), \\(5\\), so the top team has \\(5\\) points."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Statement puzzles",
    "question": "Three people each say something about the others. Here is a worked attempt to find who tells the truth. Which line contains the first mistake? Given: A says: B is a liar. Given: B says: C is a truth-teller. Given: C says: A and B are both liars. Line \\(1\\): Suppose A is a truth-teller. Line \\(2\\): Then B is a liar, because A says so. Line \\(3\\): B says C is a truth-teller and B is a liar, so C is a truth-teller. Line \\(4\\): C then tells the truth that A and B are both liars, which clashes with Line \\(1\\).",
    "options": [
      {
        "text": "Line \\(3\\) (B says C is a truth-teller and B is a liar, so C is a truth-teller)",
        "correct": true,
        "feedback": "Correct. B is a liar, so B's statement \"C is a truth-teller\" is false, and C is a liar. Line \\(3\\) reads a liar's statement as true. Lines \\(1\\) and \\(2\\) are right, and Line \\(4\\) follows from Line \\(3\\)."
      },
      {
        "text": "Line \\(2\\) (Then B is a liar, because A says so)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (Then B is a liar, because A says so). Doubted Line \\(2\\) because B is called a liar by someone who may be lying. But if A tells the truth, A's statement is true, so B is a liar, and Line \\(2\\) is right. The first wrong line is Line \\(3\\).",
        "misconceptionId": "G8-COUNTEREX:d19-B"
      },
      {
        "text": "Line \\(1\\) (Suppose A is a truth-teller)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (Suppose A is a truth-teller). Marked the supposition as the mistake. A supposition is a case to test, not a claim, so it cannot be wrong by itself. The first wrong line is Line \\(3\\).",
        "misconceptionId": "G8-CASEWORK:d19-C"
      },
      {
        "text": "Line \\(4\\) (C then tells the truth that A and B are both liars, which clashes with Line \\(1\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (C then tells the truth that A and B are both liars, which clashes with Line \\(1\\)). Blamed the last line because it ends in a clash. Line \\(4\\) follows correctly from Line \\(3\\), and the error came before it, since B's statement is false and C is a liar.",
        "misconceptionId": "G8-OVERLAP:d19-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers finding the first mistake in a worked knights-and-knaves deduction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNTEREX:d19-B",
        "description": "Chose Line \\(2\\) (Then B is a liar, because A says so)",
        "rootCause": "Claim Accepted Without Checking It — Doubted Line \\(2\\) because B is called a liar by someone who may be lying.",
        "remediation": "But if A tells the truth, A's statement is true, so B is a liar, and Line \\(2\\) is right. The first wrong line is Line \\(3\\)."
      },
      {
        "misconceptionId": "G8-CASEWORK:d19-C",
        "description": "Chose Line \\(1\\) (Suppose A is a truth-teller)",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Marked the supposition as the mistake.",
        "remediation": "A supposition is a case to test, not a claim, so it cannot be wrong by itself. The first wrong line is Line \\(3\\)."
      },
      {
        "misconceptionId": "G8-OVERLAP:d19-D",
        "description": "Chose Line \\(4\\) (C then tells the truth that A and B are both liars, which clashes with Line \\(1\\))",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Blamed the last line because it ends in a clash.",
        "remediation": "Line \\(4\\) follows correctly from Line \\(3\\), and the error came before it, since B's statement is false and C is a liar."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "question": "A monitor says that none of the \\(7\\) pupils in a row has a pen. The monitor is wrong. Which statement must be true?",
    "options": [
      {
        "text": "All \\(7\\) pupils in the row have a pen",
        "correct": false,
        "feedback": "Chose All \\(7\\) pupils in the row have a pen. Turned none into all, the opposite extreme; the monitor is wrong as soon as one pupil has a pen, so \\(3\\) pupils with pens would do and not all \\(7\\) have to.",
        "misconceptionId": "G8-COMPLEMENT:d20-A"
      },
      {
        "text": "Some pupils in the row do not have a pen",
        "correct": false,
        "feedback": "Chose Some pupils in the row do not have a pen. Used the rule for negating all, which gives some do not, on a none statement; if all \\(7\\) pupils have a pen this statement is false, though the monitor is wrong.",
        "misconceptionId": "G8-COMPLEMENT:d20-B"
      },
      {
        "text": "At least \\(1\\) pupil in the row has a pen",
        "correct": true,
        "feedback": "Correct. The monitor says nobody has a pen, so being wrong means somebody has one: at least \\(1\\) pupil in the row has a pen."
      },
      {
        "text": "Exactly \\(1\\) pupil in the row has a pen",
        "correct": false,
        "feedback": "Chose Exactly \\(1\\) pupil in the row has a pen. Took the smallest case where the monitor is wrong as the only case; \\(2\\) or more pupils could have pens and the monitor is wrong then too.",
        "misconceptionId": "G8-CASEWORK:d20-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers negating a statement about none.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPLEMENT:d20-A",
        "description": "Chose All \\(7\\) pupils in the row have a pen",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Turned none into all, the opposite extreme; the monitor is wrong as soon as one pupil has a pen, so \\(3\\) pupils with pens would do and not all \\(7\\) have to.",
        "remediation": "\"At least one\" = all − none. Count the ones to leave out, then take them from the total; do not give the left-out count as the answer."
      },
      {
        "misconceptionId": "G8-COMPLEMENT:d20-B",
        "description": "Chose Some pupils in the row do not have a pen",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Used the rule for negating all, which gives some do not, on a none statement; if all \\(7\\) pupils have a pen this statement is false, though the monitor is wrong.",
        "remediation": "\"At least one\" = all − none. Count the ones to leave out, then take them from the total; do not give the left-out count as the answer."
      },
      {
        "misconceptionId": "G8-CASEWORK:d20-D",
        "description": "Chose Exactly \\(1\\) pupil in the row has a pen",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Took the smallest case where the monitor is wrong as the only case; \\(2\\) or more pupils could have pens and the monitor is wrong then too.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "question": "Pupils A, B, C and D stand in positions \\(1\\) to \\(4\\) of a line, one pupil in each position. A pupil works out where everyone stands. Which line contains the first mistake? Given: A is in position \\(2\\). Given: C is at one end of the line. Given: A is before B. Given: D is not next to B. Line \\(1\\): A is in position \\(2\\) and before B, so B is in position \\(3\\) or \\(4\\). Line \\(2\\): C is at one end, so C is in position \\(1\\) or \\(4\\). Line \\(3\\): D is not next to B, so D is somewhere after B. Line \\(4\\): So D is in position \\(4\\) and C is in position \\(1\\).",
    "options": [
      {
        "text": "Line \\(1\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\). Doubted that B could be in position \\(4\\), but \"A is before B\" only says B comes later than position \\(2\\), so B is in \\(3\\) or \\(4\\) and Line \\(1\\) is correct.",
        "misconceptionId": "G8-MUSTMAY:d21-A"
      },
      {
        "text": "Line \\(2\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\). Doubted that C could be in either end position, but \"at one end\" allows position \\(1\\) or \\(4\\), so Line \\(2\\) is correct.",
        "misconceptionId": "G8-MUSTMAY:d21-B"
      },
      {
        "text": "Line \\(4\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\). Marked the final line because its answer is wrong, but Line \\(4\\) follows correctly from Line \\(3\\). The mistake is earlier, in Line \\(3\\).",
        "misconceptionId": "G8-OTHER:d21-C"
      },
      {
        "text": "Line \\(3\\)",
        "correct": true,
        "feedback": "Correct. \"D is not next to B\" does not say D comes after B; D could be before B. Line \\(3\\) turns \"not next to\" into \"somewhere after\", which is the first mistake."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers checking a worked ordering.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MUSTMAY:d21-A",
        "description": "Chose Line \\(1\\)",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — Doubted that B could be in position \\(4\\), but \"A is before B\" only says B comes later than position \\(2\\), so B is in \\(3\\) or \\(4\\) and Line \\(1\\) is correct.",
        "remediation": "A statement must be true only if every case that fits the facts makes it true. If one allowed case breaks it, it only may be true."
      },
      {
        "misconceptionId": "G8-MUSTMAY:d21-B",
        "description": "Chose Line \\(2\\)",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — Doubted that C could be in either end position, but \"at one end\" allows position \\(1\\) or \\(4\\), so Line \\(2\\) is correct.",
        "remediation": "A statement must be true only if every case that fits the facts makes it true. If one allowed case breaks it, it only may be true."
      },
      {
        "misconceptionId": "G8-OTHER:d21-C",
        "description": "Chose Line \\(4\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Marked the final line because its answer is wrong, but Line \\(4\\) follows correctly from Line \\(3\\).",
        "remediation": "The mistake is earlier, in Line \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "question": "A pupil works out the 15th term of this pattern. Which line contains the first mistake? Terms: \\(6\\), \\(11\\), \\(16\\), \\(21\\) Line \\(1\\): The terms go up by \\(5\\) each time. Line \\(2\\): The 15th term is the first term plus \\(15\\) steps of \\(5\\). Line \\(3\\): \\(15 × 5 = 75\\), and \\(6 + 75\\), which is \\(81\\). Line \\(4\\): So the 15th term is \\(81\\).",
    "options": [
      {
        "text": "Line \\(1\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\). Checked the gaps \\(11 − 6\\), \\(16 − 11\\) and \\(21 − 16\\) and found each is \\(5\\), so Line \\(1\\) is true. The first false line is Line \\(2\\), which counts \\(15\\) steps instead of \\(14\\).",
        "misconceptionId": "G8-RULE:d22-A"
      },
      {
        "text": "Line \\(3\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\). Checked \\(15 × 5 = 75\\) and \\(6 + 75\\), which is \\(81\\), and found both are true, so Line \\(3\\) is correct given Line \\(2\\). The error is already in Line \\(2\\), which counts \\(15\\) steps instead of \\(14\\).",
        "misconceptionId": "G8-OVERLAP:d22-B"
      },
      {
        "text": "Line \\(2\\)",
        "correct": true,
        "feedback": "Correct. Line \\(1\\) is true, since the gaps \\(5\\), \\(5\\), \\(5\\) are all the same. Line \\(2\\) is the first false line: the 15th term is \\(14\\) steps after the first term, not \\(15\\). Lines \\(3\\) and \\(4\\) follow correctly from Line \\(2\\), and the right working is \\(14 × 5 = 70\\) and \\(6 + 70\\), which is \\(76\\)."
      },
      {
        "text": "Line \\(4\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\). Compared the final answer \\(81\\) with the true 15th term, \\(6 + 14 × 5\\), which is \\(76\\), and blamed the last line. Line \\(4\\) only repeats Line \\(3\\), so the first false line is Line \\(2\\).",
        "misconceptionId": "G8-COMPARE:d22-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers finding the first mistake in a worked pattern.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RULE:d22-A",
        "description": "Chose Line \\(1\\)",
        "rootCause": "Sequence Rule Misread — Checked the gaps \\(11 − 6\\), \\(16 − 11\\) and \\(21 − 16\\) and found each is \\(5\\), so Line \\(1\\) is true.",
        "remediation": "The first false line is Line \\(2\\), which counts \\(15\\) steps instead of \\(14\\)."
      },
      {
        "misconceptionId": "G8-OVERLAP:d22-B",
        "description": "Chose Line \\(3\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Checked \\(15 × 5 = 75\\) and \\(6 + 75\\), which is \\(81\\), and found both are true, so Line \\(3\\) is correct given Line \\(2\\).",
        "remediation": "The error is already in Line \\(2\\), which counts \\(15\\) steps instead of \\(14\\)."
      },
      {
        "misconceptionId": "G8-COMPARE:d22-D",
        "description": "Chose Line \\(4\\)",
        "rootCause": "Values Not Actually Compared — Compared the final answer \\(81\\) with the true 15th term, \\(6 + 14 × 5\\), which is \\(76\\), and blamed the last line.",
        "remediation": "Line \\(4\\) only repeats Line \\(3\\), so the first false line is Line \\(2\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "question": "A number is divided by \\(4\\), then \\(6\\) is added, and then the sum is multiplied by \\(3\\). The result is \\(66\\). What was the number?",
    "options": [
      {
        "text": "\\(64\\)",
        "correct": true,
        "feedback": "Correct. Undo the last step first: \\(66 ÷ 3 = 22\\), then \\(22 − 6\\), which is \\(16\\), then \\(16 × 4 = 64\\), which undoes the division by \\(4\\)."
      },
      {
        "text": "\\(112\\)",
        "correct": false,
        "feedback": "Chose \\(112\\). Added \\(6\\) at the end, \\(22 + 6\\), which is \\(28\\), instead of undoing the adding, and then \\(28 × 4 = 112\\). Undoing adding \\(6\\) means taking away \\(6\\), so \\(22 − 6\\), which is \\(16\\), and \\(16 × 4 = 64\\).",
        "misconceptionId": "G8-WORKBACK:d23-B"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Undid the multiplying and the adding, \\(66 ÷ 3 = 22\\) and \\(22 − 6\\), which is \\(16\\), and stopped, so the division by \\(4\\) was never undone. Undoing a division means multiplying, so \\(16 × 4 = 64\\).",
        "misconceptionId": "G8-WORKBACK:d23-C"
      },
      {
        "text": "\\(86\\)",
        "correct": false,
        "feedback": "Chose \\(86\\). Multiplied \\(66\\) by \\(4\\) first and then took away \\(6\\) and divided by \\(3\\), which does the undoing in the order the steps were done. The last step is undone first, so the answer is \\(64\\).",
        "misconceptionId": "G8-WORKBACK:d23-D"
      }
    ],
    "backward": "Stage 9 Chapter 4, solving a linear equation by undoing operations; working back through a list of steps is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers working backwards.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:d23-B",
        "description": "Chose \\(112\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Added \\(6\\) at the end, \\(22 + 6\\), which is \\(28\\), instead of undoing the adding, and then \\(28 × 4 = 112\\).",
        "remediation": "Undoing adding \\(6\\) means taking away \\(6\\), so \\(22 − 6\\), which is \\(16\\), and \\(16 × 4 = 64\\)."
      },
      {
        "misconceptionId": "G8-WORKBACK:d23-C",
        "description": "Chose \\(16\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Undid the multiplying and the adding, \\(66 ÷ 3 = 22\\) and \\(22 − 6\\), which is \\(16\\), and stopped, so the division by \\(4\\) was never undone.",
        "remediation": "Undoing a division means multiplying, so \\(16 × 4 = 64\\)."
      },
      {
        "misconceptionId": "G8-WORKBACK:d23-D",
        "description": "Chose \\(86\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Multiplied \\(66\\) by \\(4\\) first and then took away \\(6\\) and divided by \\(3\\), which does the undoing in the order the steps were done.",
        "remediation": "The last step is undone first, so the answer is \\(64\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis of deduction and patterns",
    "question": "Each term of the pattern is \\(6\\) more than the one before. Which of these numbers is a term of the pattern? Terms: \\(5\\), \\(11\\), \\(17\\), \\(23\\)",
    "options": [
      {
        "text": "\\(96\\)",
        "correct": false,
        "feedback": "Chose \\(96\\). Looked for a multiple of \\(6\\), because the pattern adds \\(6\\) each time, and ignored the first term \\(5\\). Every term leaves remainder \\(5\\) on division by \\(6\\), and \\(96\\) leaves remainder \\(0\\).",
        "misconceptionId": "G8-CONDITION:d24-A"
      },
      {
        "text": "\\(95\\)",
        "correct": true,
        "feedback": "Correct. Adding \\(6\\) each time keeps the remainder on division by \\(6\\) the same. The first term \\(5\\) leaves remainder \\(5\\), so every term leaves remainder \\(5\\). Only \\(95\\) does, and \\(95 = 5 + 15 × 6\\) is the 16th term."
      },
      {
        "text": "\\(97\\)",
        "correct": false,
        "feedback": "Chose \\(97\\). Tested \\(97 − 1 = 96\\) as a multiple of \\(6\\), which checks remainder \\(1\\), instead of \\(97 − 5\\). Every term leaves remainder \\(5\\), and \\(97\\) leaves remainder \\(1\\), so \\(97\\) is not a term.",
        "misconceptionId": "G8-WRONGOP:d24-C"
      },
      {
        "text": "\\(105\\)",
        "correct": false,
        "feedback": "Chose \\(105\\). Took \\(105\\) because it is a multiple of the first term, \\(5 × 21 = 105\\). A term needs remainder \\(5\\) on division by \\(6\\), and \\(105\\) leaves remainder \\(3\\).",
        "misconceptionId": "G8-MULTIPLES:d24-D"
      }
    ],
    "backward": "Earlier in this chapter an arithmetic pattern and a quantity that stays the same were each met; Stage 9 Chapter 9 covers term-to-term rules and the nth term of a linear pattern; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers invariants.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CONDITION:d24-A",
        "description": "Chose \\(96\\)",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Looked for a multiple of \\(6\\), because the pattern adds \\(6\\) each time, and ignored the first term \\(5\\).",
        "remediation": "Every term leaves remainder \\(5\\) on division by \\(6\\), and \\(96\\) leaves remainder \\(0\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d24-C",
        "description": "Chose \\(97\\)",
        "rootCause": "Wrong Operation Substituted — Tested \\(97 − 1 = 96\\) as a multiple of \\(6\\), which checks remainder \\(1\\), instead of \\(97 − 5\\).",
        "remediation": "Every term leaves remainder \\(5\\), and \\(97\\) leaves remainder \\(1\\), so \\(97\\) is not a term."
      },
      {
        "misconceptionId": "G8-MULTIPLES:d24-D",
        "description": "Chose \\(105\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Took \\(105\\) because it is a multiple of the first term, \\(5 × 21 = 105\\).",
        "remediation": "A term needs remainder \\(5\\) on division by \\(6\\), and \\(105\\) leaves remainder \\(3\\)."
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
    "question": "Three people each say something about the others. Here is a worked attempt to find who tells the truth. Which line contains the first mistake? Given: A says: B and C are both truth-tellers. Given: B says: A is a liar. Given: C says: B is a liar. Line \\(1\\): B says A is a liar and C says B is a liar, so B and C cannot both be truth-tellers. Line \\(2\\): So A's statement is false, and B and C are both liars. Line \\(3\\): B is a liar, so B's statement is false, so A is a truth-teller. Line \\(4\\): A is a truth-teller, so B and C are both truth-tellers, as A says.",
    "options": [
      {
        "text": "Line \\(1\\) (B says A is a liar and C says B is a liar, so B and C cannot both be truth-tellers)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (B says A is a liar and C says B is a liar, so B and C cannot both be truth-tellers). Distrusted Line \\(1\\) because it uses two statements at once. But if B and C were both truth-tellers, B would call A a liar and C would call B a liar, so B would be a liar, a clash. Line \\(1\\) is right, and the first wrong line is Line \\(2\\).",
        "misconceptionId": "G8-ALWAYSTRUE:r1-A"
      },
      {
        "text": "Line \\(2\\) (So A's statement is false, and B and C are both liars)",
        "correct": true,
        "feedback": "Correct. A's statement \"B and C are both truth-tellers\" is false, so they are not both truth-tellers, and at least one is a liar. That does not make both liars, and it makes A a liar. Line \\(2\\) reads \"not both truth-tellers\" as \"both liars\"."
      },
      {
        "text": "Line \\(3\\) (B is a liar, so B's statement is false, so A is a truth-teller)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (B is a liar, so B's statement is false, so A is a truth-teller). Placed the mistake one line late because Line \\(3\\) follows naturally from Line \\(2\\). Given Line \\(2\\), B is a liar, so B's statement is false and A is a truth-teller, which is correct reasoning. The error is in Line \\(2\\).",
        "misconceptionId": "G8-COUNTEREX:r1-C"
      },
      {
        "text": "Line \\(4\\) (A is a truth-teller, so B and C are both truth-tellers, as A says)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (A is a truth-teller, so B and C are both truth-tellers, as A says). Blamed the conclusion because it reverses what Line \\(2\\) said about A. Line \\(4\\) follows correctly from Line \\(3\\), so the error entered earlier, at Line \\(2\\).",
        "misconceptionId": "G8-OVERLAP:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked knights-and-knaves deduction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ALWAYSTRUE:r1-A",
        "description": "Chose Line \\(1\\) (B says A is a liar and C says B is a liar, so B and C cannot both be truth-tellers)",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Distrusted Line \\(1\\) because it uses two statements at once.",
        "remediation": "But if B and C were both truth-tellers, B would call A a liar and C would call B a liar, so B would be a liar, a clash. Line \\(1\\) is right, and the first wrong line is Line \\(2\\)."
      },
      {
        "misconceptionId": "G8-COUNTEREX:r1-C",
        "description": "Chose Line \\(3\\) (B is a liar, so B's statement is false, so A is a truth-teller)",
        "rootCause": "Claim Accepted Without Checking It — Placed the mistake one line late because Line \\(3\\) follows naturally from Line \\(2\\).",
        "remediation": "Given Line \\(2\\), B is a liar, so B's statement is false and A is a truth-teller, which is correct reasoning. The error is in Line \\(2\\)."
      },
      {
        "misconceptionId": "G8-OVERLAP:r1-D",
        "description": "Chose Line \\(4\\) (A is a truth-teller, so B and C are both truth-tellers, as A says)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Blamed the conclusion because it reverses what Line \\(2\\) said about A.",
        "remediation": "Line \\(4\\) follows correctly from Line \\(3\\), so the error entered earlier, at Line \\(2\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "question": "Exactly one claim below holds with no exception among the whole numbers \\(1\\) to \\(60\\). Which claim is it?",
    "options": [
      {
        "text": "If a number is a multiple of \\(15\\), then it is a multiple of \\(6\\) and of \\(10\\)",
        "correct": false,
        "feedback": "Chose If a number is a multiple of \\(15\\), then it is a multiple of \\(6\\) and of \\(10\\). Reversed the two parts and took the converse for the same statement; \\(15\\) is a multiple of \\(15\\) and is not a multiple of \\(6\\), so the number \\(15\\) breaks it.",
        "misconceptionId": "G8-CLUEREV:r2-A"
      },
      {
        "text": "If a number is not a multiple of both \\(6\\) and \\(10\\), then it is not a multiple of \\(15\\)",
        "correct": false,
        "feedback": "Chose If a number is not a multiple of both \\(6\\) and \\(10\\), then it is not a multiple of \\(15\\). Put a not into both parts, which makes the inverse; the number \\(15\\) is not a multiple of both \\(6\\) and \\(10\\) and is still a multiple of \\(15\\), so it breaks the statement.",
        "misconceptionId": "G8-OVERLAP:r2-B"
      },
      {
        "text": "If a number is a multiple of \\(6\\) and of \\(10\\), then it is a multiple of \\(20\\)",
        "correct": false,
        "feedback": "Chose If a number is a multiple of \\(6\\) and of \\(10\\), then it is a multiple of \\(20\\). Checked \\(60\\) only, a multiple of \\(6\\), of \\(10\\) and of \\(20\\), and accepted the statement; the number \\(30\\) meets the if part and is not a multiple of \\(20\\).",
        "misconceptionId": "G8-ALWAYSTRUE:r2-C"
      },
      {
        "text": "If a number is a multiple of \\(6\\) and of \\(10\\), then it is a multiple of \\(15\\)",
        "correct": true,
        "feedback": "Correct. The numbers up to \\(60\\) that are multiples of both \\(6\\) and \\(10\\) are \\(30\\) and \\(60\\), and each is a multiple of \\(15\\) (\\(15 × 2 = 30\\), \\(15 × 4 = 60\\)), so no number breaks the statement."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding which statement about multiples is always true.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CLUEREV:r2-A",
        "description": "Chose If a number is a multiple of \\(15\\), then it is a multiple of \\(6\\) and of \\(10\\)",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Reversed the two parts and took the converse for the same statement; \\(15\\) is a multiple of \\(15\\) and is not a multiple of \\(6\\), so the number \\(15\\) breaks it.",
        "remediation": "Use every clue, and read each comparison the right way round: \"A before B\" puts A first. Check the final answer against each clue."
      },
      {
        "misconceptionId": "G8-OVERLAP:r2-B",
        "description": "Chose If a number is not a multiple of both \\(6\\) and \\(10\\), then it is not a multiple of \\(15\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Put a not into both parts, which makes the inverse; the number \\(15\\) is not a multiple of both \\(6\\) and \\(10\\) and is still a multiple of \\(15\\), so it breaks the statement.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-ALWAYSTRUE:r2-C",
        "description": "Chose If a number is a multiple of \\(6\\) and of \\(10\\), then it is a multiple of \\(20\\)",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Checked \\(60\\) only, a multiple of \\(6\\), of \\(10\\) and of \\(20\\), and accepted the statement; the number \\(30\\) meets the if part and is not a multiple of \\(20\\).",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "question": "Four children A, B, C and D stand in a line, and no two have the same height. A pupil works out the order from tallest to shortest. Which line contains the first mistake? Given: A is taller than B. Given: C is taller than A. Given: D is shorter than B. Line \\(1\\): C is taller than A and A is taller than B, so C is taller than B. Line \\(2\\): A is taller than B, so A is the tallest. Line \\(3\\): A is the tallest, so A is taller than D. Line \\(4\\): So the order from tallest is A, C, B, D.",
    "options": [
      {
        "text": "Line \\(1\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\). Doubted that C is taller than B, but C is taller than A and A is taller than B, so chaining the facts gives it. Line \\(1\\) is correct, and the first mistake is in Line \\(2\\).",
        "misconceptionId": "G8-STEP:r3-A"
      },
      {
        "text": "Line \\(3\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\). Doubted that A is taller than D, but if A were the tallest it would be taller than D, so Line \\(3\\) follows from Line \\(2\\). The slip was made earlier, in Line \\(2\\).",
        "misconceptionId": "G8-ARITH:r3-B"
      },
      {
        "text": "Line \\(2\\)",
        "correct": true,
        "feedback": "Correct. A is taller than B, but C is taller than A, so A is not the tallest. Line \\(2\\) treats one fact as if it settled the top place, so it is the first mistake."
      },
      {
        "text": "Line \\(4\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\). Marked the last line because the order A, C, B, D looks wrong. It follows from Line \\(2\\) and the facts, so Line \\(4\\) is not where the working first goes wrong; Line \\(2\\) is.",
        "misconceptionId": "G8-OTHER:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked ordering, grid or table.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-STEP:r3-A",
        "description": "Chose Line \\(1\\)",
        "rootCause": "Error Location Misidentified — Doubted that C is taller than B, but C is taller than A and A is taller than B, so chaining the facts gives it.",
        "remediation": "Line \\(1\\) is correct, and the first mistake is in Line \\(2\\)."
      },
      {
        "misconceptionId": "G8-ARITH:r3-B",
        "description": "Chose Line \\(3\\)",
        "rootCause": "Computation Error — Doubted that A is taller than D, but if A were the tallest it would be taller than D, so Line \\(3\\) follows from Line \\(2\\).",
        "remediation": "The slip was made earlier, in Line \\(2\\)."
      },
      {
        "misconceptionId": "G8-OTHER:r3-D",
        "description": "Chose Line \\(4\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Marked the last line because the order A, C, B, D looks wrong.",
        "remediation": "It follows from Line \\(2\\) and the facts, so Line \\(4\\) is not where the working first goes wrong; Line \\(2\\) is."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "question": "A pupil works out how many tiles are in row \\(20\\) of a floor design. Which line contains the first mistake? Terms: \\(1\\) | \\(8\\); \\(2\\) | \\(13\\); \\(3\\) | \\(18\\); \\(4\\) | \\(23\\) Line \\(1\\): Each row has \\(4\\) more tiles than the row before it. Line \\(2\\): Row \\(20\\) comes after \\(19\\) of these increases from row \\(1\\). Line \\(3\\): The \\(19\\) increases add \\(76\\) tiles in all. Line \\(4\\): So row \\(20\\) has \\(8 + 76\\), which is \\(84\\) tiles.",
    "options": [
      {
        "text": "Line \\(1\\)",
        "correct": true,
        "feedback": "Correct. Line \\(1\\) is the first false line: the table gives \\(13 − 8\\), which is \\(5\\), more tiles from row \\(1\\) to row \\(2\\), not \\(4\\). Lines \\(2\\) to \\(4\\) follow correctly from Line \\(1\\), and the right working is \\(19 × 5 = 95\\) and \\(8 + 95\\), which is \\(103\\) tiles."
      },
      {
        "text": "Line \\(2\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\). Counted \\(20\\) increases from the row number and thought \\(19\\) was one short, but row \\(20\\) is \\(19\\) increases after row \\(1\\), so Line \\(2\\) is true. The first false line is Line \\(1\\), where the increase is \\(4\\) instead of \\(5\\).",
        "misconceptionId": "G8-COUNT:r4-B"
      },
      {
        "text": "Line \\(3\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\). Distrusted the total \\(76\\) because the true total is larger, but \\(19 × 4 = 76\\) is correct for an increase of \\(4\\), so Line \\(3\\) is correct given Line \\(1\\). The first false line is Line \\(1\\), which reads the increase as \\(4\\).",
        "misconceptionId": "G8-ALWAYSTRUE:r4-C"
      },
      {
        "text": "Line \\(4\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\). Thought the \\(8\\) tiles of row \\(1\\) should not be added again, but row \\(20\\) is the first row plus the increases, so \\(8 + 76\\) is right given Line \\(3\\). The first false line is Line \\(1\\), which reads the increase as \\(4\\).",
        "misconceptionId": "G8-WORKBACK:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first false line in a worked pattern.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:r4-B",
        "description": "Chose Line \\(2\\)",
        "rootCause": "Counting Off-By-One — Counted \\(20\\) increases from the row number and thought \\(19\\) was one short, but row \\(20\\) is \\(19\\) increases after row \\(1\\), so Line \\(2\\) is true.",
        "remediation": "The first false line is Line \\(1\\), where the increase is \\(4\\) instead of \\(5\\)."
      },
      {
        "misconceptionId": "G8-ALWAYSTRUE:r4-C",
        "description": "Chose Line \\(3\\)",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Distrusted the total \\(76\\) because the true total is larger, but \\(19 × 4 = 76\\) is correct for an increase of \\(4\\), so Line \\(3\\) is correct given Line \\(1\\).",
        "remediation": "The first false line is Line \\(1\\), which reads the increase as \\(4\\)."
      },
      {
        "misconceptionId": "G8-WORKBACK:r4-D",
        "description": "Chose Line \\(4\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Thought the \\(8\\) tiles of row \\(1\\) should not be added again, but row \\(20\\) is the first row plus the increases, so \\(8 + 76\\) is right given Line \\(3\\).",
        "remediation": "The first false line is Line \\(1\\), which reads the increase as \\(4\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "question": "Nine coins lie on a table and \\(4\\) of them show heads. Each move turns over exactly two coins. Which statement about making all nine coins show tails is true?",
    "options": [
      {
        "text": "No, because there are \\(9\\) coins and each move turns over two",
        "correct": false,
        "feedback": "Chose No, because there are \\(9\\) coins and each move turns over two. Decided from the \\(9\\) coins being an odd number, but the number of coins never changes. What matters is the number of heads, which stays even, and \\(4\\) and \\(0\\) are both even, so all tails is possible.",
        "misconceptionId": "G8-PARITY:r5-A"
      },
      {
        "text": "Yes, because the number of heads is even and two heads can be turned over together",
        "correct": true,
        "feedback": "Correct. A move turns two coins, so the number of heads goes up by \\(2\\), down by \\(2\\) or stays the same, and it stays even. \\(4\\) heads is even, \\(0\\) is even, and turning two heads over together twice leaves all tails."
      },
      {
        "text": "Yes, because each move turns exactly one head to tails",
        "correct": false,
        "feedback": "Chose Yes, because each move turns exactly one head to tails. Assumed each move turns exactly one head to tails, but a move can turn two heads, or none, to tails. The number of heads stays even and \\(0\\) is even, so all tails is possible.",
        "misconceptionId": "G8-COMPLEMENT:r5-C"
      },
      {
        "text": "No, because the number of heads is always odd",
        "correct": false,
        "feedback": "Chose No, because the number of heads is always odd. Assumed the number of heads is always odd, but it starts at \\(4\\), which is even, and every move changes it by \\(2\\) more, \\(2\\) fewer or not at all, so it stays even. \\(0\\) is even, so all tails is possible.",
        "misconceptionId": "G8-PARITY:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding with an unchanging odd or even count whether a target can be reached.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PARITY:r5-A",
        "description": "Chose No, because there are \\(9\\) coins and each move turns over two",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Decided from the \\(9\\) coins being an odd number, but the number of coins never changes.",
        "remediation": "What matters is the number of heads, which stays even, and \\(4\\) and \\(0\\) are both even, so all tails is possible."
      },
      {
        "misconceptionId": "G8-COMPLEMENT:r5-C",
        "description": "Chose Yes, because each move turns exactly one head to tails",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Assumed each move turns exactly one head to tails, but a move can turn two heads, or none, to tails.",
        "remediation": "The number of heads stays even and \\(0\\) is even, so all tails is possible."
      },
      {
        "misconceptionId": "G8-PARITY:r5-D",
        "description": "Chose No, because the number of heads is always odd",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Assumed the number of heads is always odd, but it starts at \\(4\\), which is even, and every move changes it by \\(2\\) more, \\(2\\) fewer or not at all, so it stays even.",
        "remediation": "\\(0\\) is even, so all tails is possible."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis of deduction and patterns",
    "question": "Which if-then claim is true for every pupil in the table? Table: Pupil, Maths, Art, Total | P, \\(80\\), \\(60\\), \\(140\\) | Q, \\(65\\), \\(70\\), \\(135\\) | R, \\(90\\), \\(45\\), \\(135\\) | S, \\(62\\), \\(58\\), \\(120\\)",
    "options": [
      {
        "text": "If the total is more than \\(130\\), then the maths mark is more than \\(60\\)",
        "correct": true,
        "feedback": "Correct. The pupils with a total above \\(130\\) are P, Q and R, and their maths marks are \\(80\\), \\(65\\) and \\(90\\), all above \\(60\\). S is not tested because its total is \\(120\\), so the claim holds for every pupil."
      },
      {
        "text": "If the art mark is more than \\(50\\), then the total is more than \\(130\\)",
        "correct": false,
        "feedback": "Chose If the art mark is more than \\(50\\), then the total is more than \\(130\\). Swapped the subject in the first part, using the art mark instead of the maths mark. S has an art mark of \\(58\\), above \\(50\\), but a total of \\(120\\), so the claim fails for S.",
        "misconceptionId": "G8-SWAP:r6-B"
      },
      {
        "text": "If the maths mark is more than \\(80\\), then the art mark is more than \\(50\\)",
        "correct": false,
        "feedback": "Chose If the maths mark is more than \\(80\\), then the art mark is more than \\(50\\). Paired a threshold on maths with a threshold on art that do not belong together. R has a maths mark of \\(90\\) but an art mark of only \\(45\\), so the claim fails for R.",
        "misconceptionId": "G8-INCOMPLETE:r6-C"
      },
      {
        "text": "If the maths mark is more than \\(60\\), then the total is more than \\(130\\)",
        "correct": false,
        "feedback": "Chose If the maths mark is more than \\(60\\), then the total is more than \\(130\\). Used the converse, which swaps the two parts. S has a maths mark of \\(62\\), above \\(60\\), but a total of only \\(120\\), so the claim fails for S.",
        "misconceptionId": "G8-SWAP:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a table of results and an if-then claim.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SWAP:r6-B",
        "description": "Chose If the art mark is more than \\(50\\), then the total is more than \\(130\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the subject in the first part, using the art mark instead of the maths mark.",
        "remediation": "S has an art mark of \\(58\\), above \\(50\\), but a total of \\(120\\), so the claim fails for S."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r6-C",
        "description": "Chose If the maths mark is more than \\(80\\), then the art mark is more than \\(50\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Paired a threshold on maths with a threshold on art that do not belong together.",
        "remediation": "R has a maths mark of \\(90\\) but an art mark of only \\(45\\), so the claim fails for R."
      },
      {
        "misconceptionId": "G8-SWAP:r6-D",
        "description": "Chose If the maths mark is more than \\(60\\), then the total is more than \\(130\\)",
        "rootCause": "Values Swapped (Order Confused) — Used the converse, which swaps the two parts.",
        "remediation": "S has a maths mark of \\(62\\), above \\(60\\), but a total of only \\(120\\), so the claim fails for S."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Statement puzzles",
    "question": "A bag holds red and blue counters. Can all four statements about it be true together? If not, which two statements conflict? Given: Statement \\(1\\): There are exactly \\(7\\) counters in all. Given: Statement \\(2\\): There are exactly \\(6\\) red counters. Given: Statement \\(3\\): There are fewer red counters than blue counters. Given: Statement \\(4\\): There are more than \\(8\\) counters in all.",
    "options": [
      {
        "text": "No, statements \\(3\\) and \\(4\\) conflict",
        "correct": false,
        "feedback": "Chose No, statements \\(3\\) and \\(4\\) conflict. Thought a comparison of red and blue cannot go with a total. But \\(3\\) red and \\(7\\) blue make \\(10\\), which is fewer red than blue and more than \\(8\\) in all, so statements \\(3\\) and \\(4\\) can both be true.",
        "misconceptionId": "G8-OVERLAP:r7-A"
      },
      {
        "text": "Yes, all four can be true",
        "correct": false,
        "feedback": "Chose Yes, all four can be true. Tested only neighbouring statements (\\(1\\) with \\(2\\), \\(2\\) with \\(3\\), \\(3\\) with \\(4\\)) and found no clash. Statements \\(1\\) and \\(4\\) are not neighbours, and \\(7\\) in all cannot be more than \\(8\\) in all, so they conflict.",
        "misconceptionId": "G8-ALWAYSTRUE:r7-B"
      },
      {
        "text": "No, statements \\(2\\) and \\(3\\) conflict",
        "correct": false,
        "feedback": "Chose No, statements \\(2\\) and \\(3\\) conflict. Brought the total of \\(7\\) from Statement \\(1\\) into the test, where \\(6\\) red leaves \\(1\\) blue and fewer red than blue fails. Statements \\(2\\) and \\(3\\) alone can both be true, for example \\(6\\) red and \\(7\\) blue, so they do not conflict.",
        "misconceptionId": "G8-PROBTOTAL:r7-C"
      },
      {
        "text": "No, statements \\(1\\) and \\(4\\) conflict",
        "correct": true,
        "feedback": "Correct. Exactly \\(7\\) counters in all cannot also be more than \\(8\\) in all, so statements \\(1\\) and \\(4\\) conflict. Every other pair has a pair of counts that fits both."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking whether statements can all be true.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:r7-A",
        "description": "Chose No, statements \\(3\\) and \\(4\\) conflict",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Thought a comparison of red and blue cannot go with a total.",
        "remediation": "But \\(3\\) red and \\(7\\) blue make \\(10\\), which is fewer red than blue and more than \\(8\\) in all, so statements \\(3\\) and \\(4\\) can both be true."
      },
      {
        "misconceptionId": "G8-ALWAYSTRUE:r7-B",
        "description": "Chose Yes, all four can be true",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Tested only neighbouring statements (\\(1\\) with \\(2\\), \\(2\\) with \\(3\\), \\(3\\) with \\(4\\)) and found no clash.",
        "remediation": "Statements \\(1\\) and \\(4\\) are not neighbours, and \\(7\\) in all cannot be more than \\(8\\) in all, so they conflict."
      },
      {
        "misconceptionId": "G8-PROBTOTAL:r7-C",
        "description": "Chose No, statements \\(2\\) and \\(3\\) conflict",
        "rootCause": "Probability Not Put Over All the Outcomes — Brought the total of \\(7\\) from Statement \\(1\\) into the test, where \\(6\\) red leaves \\(1\\) blue and fewer red than blue fails.",
        "remediation": "Statements \\(2\\) and \\(3\\) alone can both be true, for example \\(6\\) red and \\(7\\) blue, so they do not conflict."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "question": "Which statement must be true if the guide's claim about the \\(8\\) lamps in a hall is wrong? Given: Some of the lamps in the hall are on.",
    "options": [
      {
        "text": "Some lamps in the hall are on",
        "correct": false,
        "feedback": "Chose Some lamps in the hall are on. Kept the guide's own statement unchanged; the guide is wrong, so this statement cannot be true.",
        "misconceptionId": "G8-COUNTEREX:r8-A"
      },
      {
        "text": "All \\(8\\) lamps in the hall are on",
        "correct": false,
        "feedback": "Chose All \\(8\\) lamps in the hall are on. Turned some into all, the strongest version of the guide's claim; if the guide is wrong, no lamp is on, so all \\(8\\) cannot be on.",
        "misconceptionId": "G8-COUNTEREX:r8-B"
      },
      {
        "text": "No lamp in the hall is on",
        "correct": true,
        "feedback": "Correct. The guide says at least one lamp is on, so being wrong means that none is on: no lamp in the hall is on."
      },
      {
        "text": "Exactly \\(4\\) lamps in the hall are on",
        "correct": false,
        "feedback": "Chose Exactly \\(4\\) lamps in the hall are on. Took some to mean half of the \\(8\\) lamps and chose the half case; if the guide is wrong, no lamp is on, so exactly \\(4\\) cannot be on.",
        "misconceptionId": "G8-CASEWORK:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for negating a statement about some.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNTEREX:r8-A",
        "description": "Chose Some lamps in the hall are on",
        "rootCause": "Claim Accepted Without Checking It — Kept the guide's own statement unchanged; the guide is wrong, so this statement cannot be true.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G8-COUNTEREX:r8-B",
        "description": "Chose All \\(8\\) lamps in the hall are on",
        "rootCause": "Claim Accepted Without Checking It — Turned some into all, the strongest version of the guide's claim; if the guide is wrong, no lamp is on, so all \\(8\\) cannot be on.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G8-CASEWORK:r8-D",
        "description": "Chose Exactly \\(4\\) lamps in the hall are on",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Took some to mean half of the \\(8\\) lamps and chose the half case; if the guide is wrong, no lamp is on, so exactly \\(4\\) cannot be on.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "question": "Four teams play each other once. A win scores three points, a draw one point and a loss none. The row for D is missing from the table. How many points did the four teams win altogether? Table: Team, Won, Drawn, Lost | A, \\(1\\), \\(2\\), \\(0\\) | B, \\(1\\), \\(2\\), \\(0\\) | C, \\(0\\), \\(3\\), \\(0\\)",
    "options": [
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Counted each drawn game as one point in all, instead of one point for each team, so the \\(4\\) drawn games gave \\(4\\) points. With \\(2\\) wins giving \\(6\\) points, that is \\(6 + 4\\), which is \\(10\\), but a drawn game gives \\(2\\) points in all, so the total is \\(14\\).",
        "misconceptionId": "G8-COUNT:r9-A"
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Added the points of A, B and C, \\(5 + 5 + 3\\), which is \\(13\\), and left D out because its row is missing. D can be worked out and has \\(1\\) point, so the total is \\(14\\).",
        "misconceptionId": "G8-PROBTOTAL:r9-B"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Counted only the points from wins, \\(2 × 3 = 6\\), and gave the drawn games no points. Each drawn game gives \\(1\\) point to each team, so the \\(4\\) drawn games add \\(8\\) and the total is \\(14\\).",
        "misconceptionId": "G8-COUNT:r9-C"
      },
      {
        "text": "\\(14\\)",
        "correct": true,
        "feedback": "Correct. A, B and C have \\(2\\) wins and \\(0\\) losses, so D has \\(2\\) more losses than wins. They drew \\(7\\) times, so D drew an odd number of games, and D has \\(0\\) wins, \\(1\\) draw and \\(2\\) losses. The \\(2\\) wins give \\(2 × 3 = 6\\) points and the \\(4\\) drawn games give \\(4 × 2 = 8\\) points, so \\(6 + 8\\), which is \\(14\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for completing a round-robin table.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:r9-A",
        "description": "Chose \\(10\\)",
        "rootCause": "Counting Off-By-One — Counted each drawn game as one point in all, instead of one point for each team, so the \\(4\\) drawn games gave \\(4\\) points.",
        "remediation": "With \\(2\\) wins giving \\(6\\) points, that is \\(6 + 4\\), which is \\(10\\), but a drawn game gives \\(2\\) points in all, so the total is \\(14\\)."
      },
      {
        "misconceptionId": "G8-PROBTOTAL:r9-B",
        "description": "Chose \\(13\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Added the points of A, B and C, \\(5 + 5 + 3\\), which is \\(13\\), and left D out because its row is missing.",
        "remediation": "D can be worked out and has \\(1\\) point, so the total is \\(14\\)."
      },
      {
        "misconceptionId": "G8-COUNT:r9-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Counting Off-By-One — Counted only the points from wins, \\(2 × 3 = 6\\), and gave the drawn games no points.",
        "remediation": "Each drawn game gives \\(1\\) point to each team, so the \\(4\\) drawn games add \\(8\\) and the total is \\(14\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "question": "A machine prints tickets so that each ticket number is the total of the two numbers printed just before it. Ticket \\(3\\) is \\(15\\) and ticket \\(4\\) is \\(24\\). What number is on ticket \\(8\\)?",
    "options": [
      {
        "text": "\\(384\\)",
        "correct": false,
        "feedback": "Chose \\(384\\). Doubled the last number each time instead of totalling the two before it, \\(24 × 2 × 2 × 2 × 2 = 384\\). Each ticket is the total of the two before, so the numbers are \\(39\\), \\(63\\), \\(102\\) and \\(165\\).",
        "misconceptionId": "G8-WRONGOP:r10-A"
      },
      {
        "text": "\\(432\\)",
        "correct": false,
        "feedback": "Chose \\(432\\). Treated \\(15\\) and \\(24\\) as tickets \\(1\\) and \\(2\\) and carried on to ticket \\(8\\), \\(432\\). They are tickets \\(3\\) and \\(4\\), so only \\(4\\) more totals are needed, and ticket \\(8\\) is \\(165\\).",
        "misconceptionId": "G8-CARRY:r10-B"
      },
      {
        "text": "\\(165\\)",
        "correct": true,
        "feedback": "Correct. Ticket \\(5\\) is \\(15 + 24\\), which is \\(39\\), then \\(24 + 39\\), which is \\(63\\), \\(39 + 63\\), which is \\(102\\), and \\(63 + 102\\), which is \\(165\\)."
      },
      {
        "text": "\\(102\\)",
        "correct": false,
        "feedback": "Chose \\(102\\). Stopped one ticket early, at ticket \\(7\\), which is \\(102\\). One more total gives \\(63 + 102\\), which is \\(165\\), for ticket \\(8\\).",
        "misconceptionId": "G8-OTHER:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a term of a stated recurrence by repeating the rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:r10-A",
        "description": "Chose \\(384\\)",
        "rootCause": "Wrong Operation Substituted — Doubled the last number each time instead of totalling the two before it, \\(24 × 2 × 2 × 2 × 2 = 384\\).",
        "remediation": "Each ticket is the total of the two before, so the numbers are \\(39\\), \\(63\\), \\(102\\) and \\(165\\)."
      },
      {
        "misconceptionId": "G8-CARRY:r10-B",
        "description": "Chose \\(432\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Treated \\(15\\) and \\(24\\) as tickets \\(1\\) and \\(2\\) and carried on to ticket \\(8\\), \\(432\\).",
        "remediation": "They are tickets \\(3\\) and \\(4\\), so only \\(4\\) more totals are needed, and ticket \\(8\\) is \\(165\\)."
      },
      {
        "misconceptionId": "G8-OTHER:r10-D",
        "description": "Chose \\(102\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Stopped one ticket early, at ticket \\(7\\), which is \\(102\\).",
        "remediation": "One more total gives \\(63 + 102\\), which is \\(165\\), for ticket \\(8\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "question": "A machine doubles a number, takes away \\(4\\) and then divides by \\(4\\). Out comes \\(40\\). What number went in?",
    "options": [
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Doubled \\(40\\) to get \\(80\\), took away \\(4\\) to get \\(76\\) and divided by \\(4\\) to get \\(19\\), which runs the machine again on the answer. To undo the machine, work backwards: \\(40 × 4 = 160\\), \\(160 + 4\\), which is \\(164\\), and \\(164 ÷ 2 = 82\\).",
        "misconceptionId": "G8-WORKBACK:r11-A"
      },
      {
        "text": "\\(82\\)",
        "correct": true,
        "feedback": "Correct. Undo the last step first: \\(40 × 4 = 160\\), then \\(160 + 4\\), which is \\(164\\), then \\(164 ÷ 2 = 82\\)."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Divided \\(40\\) by \\(4\\) again to get \\(10\\), and then added \\(4\\) and halved to get \\(7\\), but undoing a division means multiplying. \\(40 × 4 = 160\\), then \\(160 + 4\\), which is \\(164\\), and \\(164 ÷ 2 = 82\\).",
        "misconceptionId": "G8-WORKBACK:r11-C"
      },
      {
        "text": "\\(80\\)",
        "correct": false,
        "feedback": "Chose \\(80\\). Multiplied \\(40\\) by \\(4\\) to get \\(160\\) and halved it to get \\(80\\), but never added back the \\(4\\) that was taken away. The subtraction is undone in the middle: \\(160 + 4\\), which is \\(164\\), and \\(164 ÷ 2 = 82\\).",
        "misconceptionId": "G8-WORKBACK:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for undoing a chain of operations, last step first.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:r11-A",
        "description": "Chose \\(19\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Doubled \\(40\\) to get \\(80\\), took away \\(4\\) to get \\(76\\) and divided by \\(4\\) to get \\(19\\), which runs the machine again on the answer.",
        "remediation": "To undo the machine, work backwards: \\(40 × 4 = 160\\), \\(160 + 4\\), which is \\(164\\), and \\(164 ÷ 2 = 82\\)."
      },
      {
        "misconceptionId": "G8-WORKBACK:r11-C",
        "description": "Chose \\(7\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Divided \\(40\\) by \\(4\\) again to get \\(10\\), and then added \\(4\\) and halved to get \\(7\\), but undoing a division means multiplying.",
        "remediation": "\\(40 × 4 = 160\\), then \\(160 + 4\\), which is \\(164\\), and \\(164 ÷ 2 = 82\\)."
      },
      {
        "misconceptionId": "G8-WORKBACK:r11-D",
        "description": "Chose \\(80\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Multiplied \\(40\\) by \\(4\\) to get \\(160\\) and halved it to get \\(80\\), but never added back the \\(4\\) that was taken away.",
        "remediation": "The subtraction is undone in the middle: \\(160 + 4\\), which is \\(164\\), and \\(164 ÷ 2 = 82\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis of deduction and patterns",
    "question": "In a league of four teams each pair meets once. A win scores \\(3\\) points, a draw \\(1\\) and a loss \\(0\\). The final totals go up in equal steps of \\(2\\) from the lowest to the highest. Which statement must be true?",
    "options": [
      {
        "text": "Exactly two of the six games were drawn",
        "correct": true,
        "feedback": "Correct. There are \\(6\\) games. A decided game gives \\(3\\) points and a draw gives \\(2\\), so the total is \\(18\\) minus the number of draws. Totals going up by \\(2\\) from a add to \\(4a + 12\\), which forces \\(a = 1\\) with \\(2\\) draws, or \\(a = 0\\) with \\(6\\) draws. With \\(6\\) draws every team has \\(3\\) points, so \\(a = 1\\), the totals are \\(1\\), \\(3\\), \\(5\\), \\(7\\) and \\(2\\) games were drawn."
      },
      {
        "text": "Exactly one of the six games was drawn",
        "correct": false,
        "feedback": "Chose Exactly one of the six games was drawn. The totals \\(1\\), \\(3\\), \\(5\\), \\(7\\) add to \\(16\\), which is \\(2\\) less than \\(18\\). Thought each draw removes \\(2\\) points, giving \\(1\\) draw. A draw gives \\(2\\) points instead of \\(3\\), so it removes only \\(1\\) point, and \\(2\\) draws are needed.",
        "misconceptionId": "G8-PROBTOTAL:r12-B"
      },
      {
        "text": "No game was drawn",
        "correct": false,
        "feedback": "Chose No game was drawn. Assumed every game has a winner, so the total is \\(18\\). Totals going up by \\(2\\) add to \\(4a + 12\\), and \\(4a + 12 = 18\\) means \\(4a = 6\\), which no whole number a gives. So some games were drawn.",
        "misconceptionId": "G8-PROBTOTAL:r12-C"
      },
      {
        "text": "Exactly four of the six games were drawn",
        "correct": false,
        "feedback": "Chose Exactly four of the six games were drawn. Counted the games that had a winner instead of the drawn games. The totals \\(1\\), \\(3\\), \\(5\\), \\(7\\) add to \\(16\\): \\(4\\) decided games give \\(4 × 3 = 12\\) and \\(2\\) drawn games give \\(2 × 2 = 4\\), so \\(2\\) games were drawn.",
        "misconceptionId": "G8-COUNT:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a round robin whose totals form a pattern.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PROBTOTAL:r12-B",
        "description": "Chose Exactly one of the six games was drawn",
        "rootCause": "Probability Not Put Over All the Outcomes — The totals \\(1\\), \\(3\\), \\(5\\), \\(7\\) add to \\(16\\), which is \\(2\\) less than \\(18\\).",
        "remediation": "Thought each draw removes \\(2\\) points, giving \\(1\\) draw. A draw gives \\(2\\) points instead of \\(3\\), so it removes only \\(1\\) point, and \\(2\\) draws are needed."
      },
      {
        "misconceptionId": "G8-PROBTOTAL:r12-C",
        "description": "Chose No game was drawn",
        "rootCause": "Probability Not Put Over All the Outcomes — Assumed every game has a winner, so the total is \\(18\\).",
        "remediation": "Totals going up by \\(2\\) add to \\(4a + 12\\), and \\(4a + 12 = 18\\) means \\(4a = 6\\), which no whole number a gives. So some games were drawn."
      },
      {
        "misconceptionId": "G8-COUNT:r12-D",
        "description": "Chose Exactly four of the six games were drawn",
        "rootCause": "Counting Off-By-One — Counted the games that had a winner instead of the drawn games.",
        "remediation": "The totals \\(1\\), \\(3\\), \\(5\\), \\(7\\) add to \\(16\\): \\(4\\) decided games give \\(4 × 3 = 12\\) and \\(2\\) drawn games give \\(2 × 2 = 4\\), so \\(2\\) games were drawn."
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
  title: "Logic, Deduction and Patterns — Advanced Core",
  subtitle: "Grade 8 · Level 2 · Advanced Core",
  description: "Statement puzzles, conditionals and counterexamples, ordering, grids and tables, patterns and sequences, and extremal and invariant reasoning — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with more questions that need two steps. It is untimed. Write your working on paper before you choose. A truth-teller always tells the truth and a liar always lies. \"Must be true\" means true in every case the facts allow, \"may be true\" means true in some cases and false in others, and \"cannot be true\" means false in every case. \"Exactly one\" means one and no more. For \"if P then Q\", the converse is \"if Q then P\" and the contrapositive is \"if not Q then not P\". A statement is \"always true\" for a group only if it holds for every member of the group and the group has members that meet its \"if\" part. A pattern rule is named in the question or fixed by at least four terms. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
