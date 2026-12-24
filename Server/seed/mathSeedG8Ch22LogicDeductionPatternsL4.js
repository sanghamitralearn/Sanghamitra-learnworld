// Logic, Deduction and Patterns — Grade 8, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch22-logic-deduction-patterns-level-4.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch22LogicDeductionPatternsL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-22-logic-deduction-patterns";
const CHAPTER_NAME = "Logic, Deduction and Patterns";
const LEVEL = 4;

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
    "tier": "H",
    "question": "Four pupils A, B, C and D stand in a queue, and A is ahead of D. Exactly one of the three statements is true. Who is at the front? Given: Statement P: C is at the front. Given: Statement Q: D is at the back. Given: Statement R: C is ahead of D.",
    "options": [
      {
        "text": "A",
        "correct": true,
        "feedback": "Correct. If C were at the front, P and R would both be true, so P is false. If D were at the back, C would be ahead of D, so Q and R would both be true, so Q is false. So R is the one true statement: C is ahead of D, C is not at the front, and D is not at the back. With A ahead of D, A is at the front."
      },
      {
        "text": "C",
        "correct": false,
        "feedback": "Chose C. Took Statement P as the true one and stopped. If C were at the front, C would also be ahead of D, so P and R would both be true, which is two true statements.",
        "misconceptionId": "G8-COUNTEREX:w1-B"
      },
      {
        "text": "D",
        "correct": false,
        "feedback": "Chose D. Read \"A is ahead of D\" the wrong way round and put D in front. The facts say A is ahead of D, so D cannot be at the front.",
        "misconceptionId": "G8-CLUEREV:w1-C"
      },
      {
        "text": "B",
        "correct": false,
        "feedback": "Chose B. Placed B at the front because no statement names B. If B were at the front, either two statements would be true or none would, never exactly one.",
        "misconceptionId": "G8-COUNTEREX:w1-D"
      }
    ],
    "retryHint": "Test each statement as the only true one, and rule it out if a second statement then comes out true as well.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers puzzles with exactly one true statement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNTEREX:w1-B",
        "description": "Chose C",
        "rootCause": "Claim Accepted Without Checking It — Took Statement P as the true one and stopped.",
        "remediation": "If C were at the front, C would also be ahead of D, so P and R would both be true, which is two true statements."
      },
      {
        "misconceptionId": "G8-CLUEREV:w1-C",
        "description": "Chose D",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read \"A is ahead of D\" the wrong way round and put D in front.",
        "remediation": "The facts say A is ahead of D, so D cannot be at the front."
      },
      {
        "misconceptionId": "G8-COUNTEREX:w1-D",
        "description": "Chose B",
        "rootCause": "Claim Accepted Without Checking It — Placed B at the front because no statement names B.",
        "remediation": "If B were at the front, either two statements would be true or none would, never exactly one."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "tier": "H",
    "question": "Raffle tickets are numbered from \\(1\\) to \\(61\\). Only one of X and Y is sufficient but not necessary for a ticket number to leave remainder \\(3\\) on division by \\(4\\). Using the condition that qualifies, which is the greatest ticket number that fits it? Given: X: a ticket number leaves remainder \\(7\\) on division by \\(8\\). Given: Y: a ticket number is odd. Given: Sufficient means enough on its own to guarantee the result; necessary means the result cannot happen without it.",
    "options": [
      {
        "text": "\\(61\\)",
        "correct": false,
        "feedback": "Chose \\(61\\). Used Y, which is necessary but not sufficient, and took the greatest odd ticket number; an odd number such as \\(1\\) leaves remainder \\(1\\), not \\(3\\), on division by \\(4\\).",
        "misconceptionId": "G8-COMPARE:w2-A"
      },
      {
        "text": "\\(55\\)",
        "correct": true,
        "feedback": "Correct. X is sufficient, since eight times a whole number plus \\(7\\) leaves remainder \\(3\\) on division by \\(4\\), and not necessary, since \\(3\\) leaves remainder \\(3\\), not \\(7\\), on division by \\(8\\). Y is not sufficient, since \\(1\\) is odd. The greatest ticket number meeting X is \\(8 × 6 + 7 = 55\\)."
      },
      {
        "text": "\\(59\\)",
        "correct": false,
        "feedback": "Chose \\(59\\). Found the greatest ticket number that leaves remainder \\(3\\) on division by \\(4\\), which is \\(59\\), and ignored both conditions; \\(59\\) leaves remainder \\(3\\) on division by \\(8\\), so it does not meet X.",
        "misconceptionId": "G8-OVERLAP:w2-C"
      },
      {
        "text": "\\(56\\)",
        "correct": false,
        "feedback": "Chose \\(56\\). Read remainder \\(7\\) on division by \\(8\\) as being a multiple of \\(8\\) and took the greatest multiple of \\(8\\) up to \\(61\\); \\(56\\) leaves remainder \\(0\\) on division by \\(8\\), so it does not meet X.",
        "misconceptionId": "G8-COMPARE:w2-D"
      }
    ],
    "retryHint": "Try each condition on small ticket numbers, then list the ticket numbers that meet the right condition downwards from \\(61\\).",
    "backward": "Chapter N1, remainders and multiples; extended here beyond Stage 9 to separate necessary from sufficient conditions and find the greatest number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPARE:w2-A",
        "description": "Chose \\(61\\)",
        "rootCause": "Values Not Actually Compared — Used Y, which is necessary but not sufficient, and took the greatest odd ticket number; an odd number such as \\(1\\) leaves remainder \\(1\\), not \\(3\\), on division by \\(4\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G8-OVERLAP:w2-C",
        "description": "Chose \\(59\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found the greatest ticket number that leaves remainder \\(3\\) on division by \\(4\\), which is \\(59\\), and ignored both conditions; \\(59\\) leaves remainder \\(3\\) on division by \\(8\\), so it does not meet X.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-COMPARE:w2-D",
        "description": "Chose \\(56\\)",
        "rootCause": "Values Not Actually Compared — Read remainder \\(7\\) on division by \\(8\\) as being a multiple of \\(8\\) and took the greatest multiple of \\(8\\) up to \\(61\\); \\(56\\) leaves remainder \\(0\\) on division by \\(8\\), so it does not meet X.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "tier": "S",
    "question": "Three pupils A, B and C each have one pen colour and one desk, and no two share a desk. What do the two facts tell you about B? Given: If B has the blue pen, then A has desk \\(1\\). Given: A has desk \\(3\\).",
    "options": [
      {
        "text": "B has the blue pen",
        "correct": false,
        "feedback": "Chose B has the blue pen. Took the if-then as saying B has the blue pen, but it only says what follows if B does. A has desk \\(3\\), so the if-then does not apply and B does not have the blue pen.",
        "misconceptionId": "G8-INCOMPLETE:w3-A"
      },
      {
        "text": "B has desk \\(1\\)",
        "correct": false,
        "feedback": "Chose B has desk \\(1\\). Took the leftover desk for B once A had desk \\(3\\), but desk \\(1\\) or desk \\(2\\) could be B's. The facts say nothing about B's desk, only about B's pen.",
        "misconceptionId": "G8-MUSTMAY:w3-B"
      },
      {
        "text": "B does not have the blue pen",
        "correct": true,
        "feedback": "Correct. A has desk \\(3\\), so A does not have desk \\(1\\). If B had the blue pen, A would have desk \\(1\\), so B does not have the blue pen."
      },
      {
        "text": "A has the blue pen",
        "correct": false,
        "feedback": "Chose A has the blue pen. Gave the blue pen to A because A is the other pupil named in the if-then. The if-then names A's desk and not A's pen, so it does not say who has the blue pen.",
        "misconceptionId": "G8-OTHER:w3-D"
      }
    ],
    "retryHint": "Say the if-then in words, check whether its second part is true, and then decide what that means for its first part.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a grid of three attributes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:w3-A",
        "description": "Chose B has the blue pen",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the if-then as saying B has the blue pen, but it only says what follows if B does.",
        "remediation": "A has desk \\(3\\), so the if-then does not apply and B does not have the blue pen."
      },
      {
        "misconceptionId": "G8-MUSTMAY:w3-B",
        "description": "Chose B has desk \\(1\\)",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — Took the leftover desk for B once A had desk \\(3\\), but desk \\(1\\) or desk \\(2\\) could be B's.",
        "remediation": "The facts say nothing about B's desk, only about B's pen."
      },
      {
        "misconceptionId": "G8-OTHER:w3-D",
        "description": "Chose A has the blue pen",
        "rootCause": "Not Yet Grouped (Grade 8) — Gave the blue pen to A because A is the other pupil named in the if-then.",
        "remediation": "The if-then names A's desk and not A's pen, so it does not say who has the blue pen."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "tier": "H",
    "question": "A counter starts at \\(7\\) and multiplies by the same whole number each step. Exactly one of A and B is a truth-teller, and the 4th number is less than \\(300\\). What is the first number greater than \\(400\\)? Given: A says: The 3rd number is \\(63\\). Given: B says: The 2nd number is \\(28\\).",
    "options": [
      {
        "text": "\\(448\\)",
        "correct": false,
        "feedback": "Chose \\(448\\). Took B as the truth-teller, so the multiplier was \\(4\\) and the numbers \\(7\\), \\(28\\), \\(112\\) and \\(448\\). Then the 4th number is \\(448\\), which is not less than \\(300\\), so B is a liar, the multiplier is \\(3\\) and the answer is \\(567\\).",
        "misconceptionId": "G8-OTHER:w4-A"
      },
      {
        "text": "\\(189\\)",
        "correct": false,
        "feedback": "Chose \\(189\\). Worked out the multiplier \\(3\\) and stopped at \\(189\\), the last number less than \\(400\\), and gave it as the answer. The first number greater than \\(400\\) is the next one, \\(189 × 3 = 567\\).",
        "misconceptionId": "G8-SOLVEEND:w4-B"
      },
      {
        "text": "\\(1\\,701\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,701\\). Went one number past the first one over the limit, \\(567 × 3 = 1\\,701\\). The first number greater than \\(400\\) is \\(567\\).",
        "misconceptionId": "G8-PROBTOTAL:w4-C"
      },
      {
        "text": "\\(567\\)",
        "correct": true,
        "feedback": "Correct. If A tells the truth the multiplier is \\(3\\), since \\(7 × 3 × 3 = 63\\). If B tells the truth it is \\(4\\), since \\(7 × 4 = 28\\), but then the 4th number is \\(448\\), which is not less than \\(300\\). So the multiplier is \\(3\\) and the numbers are \\(7\\), \\(21\\), \\(63\\), \\(189\\), \\(567\\), and \\(567\\) is the first over \\(400\\)."
      }
    ],
    "retryHint": "Work out which speaker can be telling the truth, then find the multiplier and keep multiplying until a number is greater than the limit.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers geometric patterns, deducing a multiplier and a first term over a limit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:w4-A",
        "description": "Chose \\(448\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Took B as the truth-teller, so the multiplier was \\(4\\) and the numbers \\(7\\), \\(28\\), \\(112\\) and \\(448\\).",
        "remediation": "Then the 4th number is \\(448\\), which is not less than \\(300\\), so B is a liar, the multiplier is \\(3\\) and the answer is \\(567\\)."
      },
      {
        "misconceptionId": "G8-SOLVEEND:w4-B",
        "description": "Chose \\(189\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Worked out the multiplier \\(3\\) and stopped at \\(189\\), the last number less than \\(400\\), and gave it as the answer.",
        "remediation": "The first number greater than \\(400\\) is the next one, \\(189 × 3 = 567\\)."
      },
      {
        "misconceptionId": "G8-PROBTOTAL:w4-C",
        "description": "Chose \\(1\\,701\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Went one number past the first one over the limit, \\(567 × 3 = 1\\,701\\).",
        "remediation": "The first number greater than \\(400\\) is \\(567\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "tier": "H",
    "question": "Lamp P flashes the first block of numbers shown over and over, and lamp Q flashes the second block, with flashes counted from \\(1\\). What is the greatest flash number below \\(1\\,000\\) where P shows \\(2\\) and Q shows \\(3\\)? Terms: \\(6\\), \\(2\\), \\(9\\), \\(4\\) Terms: \\(7\\), \\(1\\), \\(8\\), \\(3\\), \\(5\\)",
    "options": [
      {
        "text": "\\(993\\)",
        "correct": false,
        "feedback": "Chose \\(993\\). Counted the first flash as \\(0\\), so P shows \\(2\\) at remainder \\(1\\) on division by \\(4\\) and Q shows \\(3\\) at remainder \\(3\\) on division by \\(5\\), which \\(993\\) meets. Flash \\(1\\) is the first number, so the remainders are \\(2\\) and \\(4\\), which \\(994\\) meets.",
        "misconceptionId": "G8-COUNT:w5-A"
      },
      {
        "text": "\\(998\\)",
        "correct": false,
        "feedback": "Chose \\(998\\). Used only lamp P, so P shows \\(2\\) at \\(998\\), but \\(998\\) leaves remainder \\(3\\) on division by \\(5\\), so Q shows \\(8\\) there, not \\(3\\). Both lamps must match, which gives \\(994\\).",
        "misconceptionId": "G8-INCOMPLETE:w5-B"
      },
      {
        "text": "\\(992\\)",
        "correct": false,
        "feedback": "Chose \\(992\\). Mixed up the two lamps, using remainder \\(0\\) on division by \\(4\\) and remainder \\(2\\) on division by \\(5\\), which \\(992\\) meets. P shows \\(2\\) at flash \\(2\\), and Q shows \\(3\\) at flash \\(4\\), which gives \\(994\\).",
        "misconceptionId": "G8-REMAINDER:w5-C"
      },
      {
        "text": "\\(994\\)",
        "correct": true,
        "feedback": "Correct. P shows \\(2\\) at flash numbers that leave remainder \\(2\\) on division by \\(4\\), and Q shows \\(3\\) at flash numbers that leave remainder \\(4\\) on division by \\(5\\). Testing down from \\(999\\), \\(4 × 248 = 992\\) and \\(992 + 2\\) is \\(994\\), and \\(5 × 198 = 990\\) and \\(990 + 4\\) is \\(994\\), so \\(994\\)."
      }
    ],
    "retryHint": "Find the position of \\(2\\) in the first block and the position of \\(3\\) in the second block, then test numbers from \\(999\\) downwards.",
    "backward": "Grade \\(8\\) Chapter N1, multiples and remainders; reading a repeating block by position and finding the greatest number meeting remainder conditions are extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers extremal divisibility.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:w5-A",
        "description": "Chose \\(993\\)",
        "rootCause": "Counting Off-By-One — Counted the first flash as \\(0\\), so P shows \\(2\\) at remainder \\(1\\) on division by \\(4\\) and Q shows \\(3\\) at remainder \\(3\\) on division by \\(5\\), which \\(993\\) meets.",
        "remediation": "Flash \\(1\\) is the first number, so the remainders are \\(2\\) and \\(4\\), which \\(994\\) meets."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w5-B",
        "description": "Chose \\(998\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used only lamp P, so P shows \\(2\\) at \\(998\\), but \\(998\\) leaves remainder \\(3\\) on division by \\(5\\), so Q shows \\(8\\) there, not \\(3\\).",
        "remediation": "Both lamps must match, which gives \\(994\\)."
      },
      {
        "misconceptionId": "G8-REMAINDER:w5-C",
        "description": "Chose \\(992\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Mixed up the two lamps, using remainder \\(0\\) on division by \\(4\\) and remainder \\(2\\) on division by \\(5\\), which \\(992\\) meets.",
        "remediation": "P shows \\(2\\) at flash \\(2\\), and Q shows \\(3\\) at flash \\(4\\), which gives \\(994\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis of deduction and patterns",
    "tier": "H",
    "question": "A, B and C each played a game and scored a whole number of points from \\(0\\) to \\(50\\). Exactly two of them are liars. What is the greatest possible total of the scores of A and B? Given: A says: I scored at least \\(38\\). Given: B says: A is a truth-teller. Given: C says: B scored at most \\(40\\).",
    "options": [
      {
        "text": "\\(78\\)",
        "correct": false,
        "feedback": "Chose \\(78\\). Read the opposite of at least \\(38\\) as at most \\(38\\), so \\(38 + 40 = 78\\). Not at least \\(38\\) means \\(37\\) or fewer, so the greatest total is \\(37 + 40 = 77\\).",
        "misconceptionId": "G8-ATLEAST:w6-A"
      },
      {
        "text": "\\(77\\)",
        "correct": true,
        "feedback": "Correct. If A told the truth, B’s words that A is a truth-teller would be true, so B would tell the truth too, and only C could be a liar: one liar, not two. So A is a liar, B’s words are false, so B is a liar, and C tells the truth. A scored at most \\(37\\) and B at most \\(40\\), so the greatest total is \\(37 + 40 = 77\\)."
      },
      {
        "text": "\\(100\\)",
        "correct": false,
        "feedback": "Chose \\(100\\). Used the top score for both, \\(50 + 50 = 100\\), and skipped the deduction. The two liars are A and B, which limits them to at most \\(37\\) and at most \\(40\\), so the greatest total is \\(77\\).",
        "misconceptionId": "G8-OVERLAP:w6-C"
      },
      {
        "text": "\\(90\\)",
        "correct": false,
        "feedback": "Chose \\(90\\). Took A at his word, so A could score \\(50\\), and \\(50 + 40 = 90\\). Two liars means A is one of them, so A scored at most \\(37\\) and the greatest total is \\(37 + 40 = 77\\).",
        "misconceptionId": "G8-ATLEAST:w6-D"
      }
    ],
    "retryHint": "Decide who the two liars are, turn each statement into a limit on the score, then add the greatest scores allowed.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers deduction and bounds.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ATLEAST:w6-A",
        "description": "Chose \\(78\\)",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Read the opposite of at least \\(38\\) as at most \\(38\\), so \\(38 + 40 = 78\\).",
        "remediation": "Not at least \\(38\\) means \\(37\\) or fewer, so the greatest total is \\(37 + 40 = 77\\)."
      },
      {
        "misconceptionId": "G8-OVERLAP:w6-C",
        "description": "Chose \\(100\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Used the top score for both, \\(50 + 50 = 100\\), and skipped the deduction.",
        "remediation": "The two liars are A and B, which limits them to at most \\(37\\) and at most \\(40\\), so the greatest total is \\(77\\)."
      },
      {
        "misconceptionId": "G8-ATLEAST:w6-D",
        "description": "Chose \\(90\\)",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Took A at his word, so A could score \\(50\\), and \\(50 + 40 = 90\\).",
        "remediation": "Two liars means A is one of them, so A scored at most \\(37\\) and the greatest total is \\(37 + 40 = 77\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "tier": "H",
    "question": "Three friends A, B and C hold the tickets \\(5\\), \\(6\\) and \\(8\\), one each, as the clues say. What is the greatest number below \\(100\\) that is a multiple of C's ticket and leaves remainder \\(4\\) on division by \\(7\\)? Given: A holds neither the \\(5\\) nor the \\(6\\). Given: B does not hold the \\(6\\).",
    "options": [
      {
        "text": "\\(60\\)",
        "correct": true,
        "feedback": "Correct. A holds neither the \\(5\\) nor the \\(6\\), so A holds the \\(8\\). B does not hold the \\(6\\), so B holds the \\(5\\) and C holds the \\(6\\). The multiples of \\(6\\) below \\(100\\) with remainder \\(4\\) on division by \\(7\\) include \\(18\\) and \\(60\\), and the greatest is \\(60\\)."
      },
      {
        "text": "\\(88\\)",
        "correct": false,
        "feedback": "Chose \\(88\\). Used A's ticket, the \\(8\\), for C. A holds the \\(8\\) and B holds the \\(5\\), which leaves the \\(6\\) for C, so the greatest multiple of \\(6\\) with remainder \\(4\\) on division by \\(7\\) is \\(60\\).",
        "misconceptionId": "G8-COMPARE:w7-B"
      },
      {
        "text": "\\(95\\)",
        "correct": false,
        "feedback": "Chose \\(95\\). Used B's ticket, the \\(5\\), for C. B holds the \\(5\\), which leaves the \\(6\\) for C, so the greatest multiple of \\(6\\) with remainder \\(4\\) on division by \\(7\\) is \\(60\\).",
        "misconceptionId": "G8-COMPARE:w7-C"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Found the least number that fits instead of the greatest. The multiples of \\(6\\) that leave remainder \\(4\\) on division by \\(7\\) are \\(18\\), \\(60\\) and so on, and the greatest below \\(100\\) is \\(60\\).",
        "misconceptionId": "G8-COMPARE:w7-D"
      }
    ],
    "retryHint": "Cross out the tickets each friend cannot hold to find C's ticket, then list the multiples of it from the top of the range.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers an identity puzzle that fixes a number for an extremal search.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPARE:w7-B",
        "description": "Chose \\(88\\)",
        "rootCause": "Values Not Actually Compared — Used A's ticket, the \\(8\\), for C.",
        "remediation": "A holds the \\(8\\) and B holds the \\(5\\), which leaves the \\(6\\) for C, so the greatest multiple of \\(6\\) with remainder \\(4\\) on division by \\(7\\) is \\(60\\)."
      },
      {
        "misconceptionId": "G8-COMPARE:w7-C",
        "description": "Chose \\(95\\)",
        "rootCause": "Values Not Actually Compared — Used B's ticket, the \\(5\\), for C.",
        "remediation": "B holds the \\(5\\), which leaves the \\(6\\) for C, so the greatest multiple of \\(6\\) with remainder \\(4\\) on division by \\(7\\) is \\(60\\)."
      },
      {
        "misconceptionId": "G8-COMPARE:w7-D",
        "description": "Chose \\(18\\)",
        "rootCause": "Values Not Actually Compared — Found the least number that fits instead of the greatest.",
        "remediation": "The multiples of \\(6\\) that leave remainder \\(4\\) on division by \\(7\\) are \\(18\\), \\(60\\) and so on, and the greatest below \\(100\\) is \\(60\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "tier": "C",
    "question": "Each term of a pattern is the sum of the two terms before it, and the first two terms are \\(8\\) and \\(14\\). Which statement about the 4th term is true?",
    "options": [
      {
        "text": "The 4th term is \\(28\\)",
        "correct": false,
        "feedback": "Chose The 4th term is \\(28\\). Added the 2nd term to itself, \\(14 + 14 = 28\\). The 4th term is the sum of the 2nd and 3rd terms, \\(14 + 22 = 36\\).",
        "misconceptionId": "G8-PRODRULE:w8-A"
      },
      {
        "text": "The 4th term is \\(30\\)",
        "correct": false,
        "feedback": "Chose The 4th term is \\(30\\). Added the 1st term to the 3rd term, \\(22 + 8 = 30\\). The 4th term is the sum of the two terms just before it, \\(14 + 22 = 36\\).",
        "misconceptionId": "G8-PRODRULE:w8-B"
      },
      {
        "text": "The 4th term is \\(36\\)",
        "correct": true,
        "feedback": "Correct. The 3rd term is \\(8 + 14 = 22\\), and the 4th term is \\(14 + 22 = 36\\)."
      },
      {
        "text": "The 4th term is \\(44\\)",
        "correct": false,
        "feedback": "Chose The 4th term is \\(44\\). Doubled the 3rd term, \\(22 + 22 = 44\\). The 4th term is the sum of the 2nd and 3rd terms, \\(14 + 22 = 36\\).",
        "misconceptionId": "G8-OTHER:w8-D"
      }
    ],
    "retryHint": "Add the first two terms to find the 3rd term, then add the 2nd and 3rd terms.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a stated recurrence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PRODRULE:w8-A",
        "description": "Chose The 4th term is \\(28\\)",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the 2nd term to itself, \\(14 + 14 = 28\\).",
        "remediation": "The 4th term is the sum of the 2nd and 3rd terms, \\(14 + 22 = 36\\)."
      },
      {
        "misconceptionId": "G8-PRODRULE:w8-B",
        "description": "Chose The 4th term is \\(30\\)",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the 1st term to the 3rd term, \\(22 + 8 = 30\\).",
        "remediation": "The 4th term is the sum of the two terms just before it, \\(14 + 22 = 36\\)."
      },
      {
        "misconceptionId": "G8-OTHER:w8-D",
        "description": "Chose The 4th term is \\(44\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Doubled the 3rd term, \\(22 + 22 = 44\\).",
        "remediation": "The 4th term is the sum of the 2nd and 3rd terms, \\(14 + 22 = 36\\)."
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
    "tier": "S",
    "question": "A secret whole number is between \\(1\\) and \\(99\\). Exactly one of the four statements about it is false. Which statement is false? Given: Statement P: The number is a multiple of \\(8\\). Given: Statement Q: The number is a multiple of \\(9\\). Given: Statement R: The number is less than \\(20\\). Given: Statement S: The number is greater than \\(30\\).",
    "options": [
      {
        "text": "Statement P",
        "correct": false,
        "feedback": "Chose Statement P. Thought no number is a multiple of both \\(8\\) and \\(9\\), and named the first of the two. But \\(72\\) is a multiple of both \\(8\\) and \\(9\\), so P and Q can both be true.",
        "misconceptionId": "G8-OVERLAP:d1-A"
      },
      {
        "text": "Statement Q",
        "correct": false,
        "feedback": "Chose Statement Q. Picked the statement with the biggest-sounding condition without testing it. The numbers that are multiples of both \\(8\\) and \\(9\\) are \\(72\\) only, which fits Q.",
        "misconceptionId": "G8-INCOMPLETE:d1-B"
      },
      {
        "text": "Statement S",
        "correct": false,
        "feedback": "Chose Statement S. Saw that R and S clash and named S, the later one, without checking which of them is false. P and Q fit only \\(72\\), and \\(72\\) is greater than \\(30\\), so S is true.",
        "misconceptionId": "G8-INCOMPLETE:d1-C"
      },
      {
        "text": "Statement R",
        "correct": true,
        "feedback": "Correct. R and S clash, since no number is both less than \\(20\\) and greater than \\(30\\), so one of them is false. P and Q are both true for \\(72\\) only, and \\(72\\) is greater than \\(30\\), so S is true and R is false."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers puzzles with exactly one false statement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:d1-A",
        "description": "Chose Statement P",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Thought no number is a multiple of both \\(8\\) and \\(9\\), and named the first of the two.",
        "remediation": "But \\(72\\) is a multiple of both \\(8\\) and \\(9\\), so P and Q can both be true."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d1-B",
        "description": "Chose Statement Q",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Picked the statement with the biggest-sounding condition without testing it.",
        "remediation": "The numbers that are multiples of both \\(8\\) and \\(9\\) are \\(72\\) only, which fits Q."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d1-C",
        "description": "Chose Statement S",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Saw that R and S clash and named S, the later one, without checking which of them is false.",
        "remediation": "P and Q fit only \\(72\\), and \\(72\\) is greater than \\(30\\), so S is true."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "tier": "T",
    "question": "Each statement is about a run of consecutive whole numbers that starts at any whole number from \\(1\\) to \\(20\\). Which ONE statement is NOT always true?",
    "options": [
      {
        "text": "The sum of four consecutive numbers is a multiple of \\(4\\)",
        "correct": true,
        "feedback": "Correct. Starting at \\(1\\), the run \\(1\\), \\(2\\), \\(3\\), \\(4\\) adds up to \\(10\\), which is not a multiple of \\(4\\), so the statement is not always true."
      },
      {
        "text": "The product of two consecutive numbers is even",
        "correct": false,
        "feedback": "Chose The product of two consecutive numbers is even. Looked for a run in which both numbers are odd and did not notice that neighbours alternate between odd and even, so one of every two neighbours is even and the product is even.",
        "misconceptionId": "G8-OVERLAP:d2-B"
      },
      {
        "text": "The sum of three consecutive numbers is a multiple of \\(3\\)",
        "correct": false,
        "feedback": "Chose The sum of three consecutive numbers is a multiple of \\(3\\). Added the run \\(2\\), \\(3\\) and \\(4\\) and got \\(10\\), which is not a multiple of \\(3\\); the correct sum is \\(2 + 3 + 4 = 9\\), and every run of three adds up to three times its middle number.",
        "misconceptionId": "G8-WRONGOP:d2-C"
      },
      {
        "text": "The sum of two consecutive numbers is odd",
        "correct": false,
        "feedback": "Chose The sum of two consecutive numbers is odd. Dropped the word consecutive and tried \\(1 + 3 = 4\\), which is even; for neighbours such as \\(5\\) and \\(6\\) the sum is \\(11\\), and two neighbours always add to an odd number.",
        "misconceptionId": "G8-PARITY:d2-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers deciding which statement is not always true.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:d2-B",
        "description": "Chose The product of two consecutive numbers is even",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Looked for a run in which both numbers are odd and did not notice that neighbours alternate between odd and even, so one of every two neighbours is even and the product is even.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-WRONGOP:d2-C",
        "description": "Chose The sum of three consecutive numbers is a multiple of \\(3\\)",
        "rootCause": "Wrong Operation Substituted — Added the run \\(2\\), \\(3\\) and \\(4\\) and got \\(10\\), which is not a multiple of \\(3\\); the correct sum is \\(2 + 3 + 4 = 9\\), and every run of three adds up to three times its middle number.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-PARITY:d2-D",
        "description": "Chose The sum of two consecutive numbers is odd",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Dropped the word consecutive and tried \\(1 + 3 = 4\\), which is even; for neighbours such as \\(5\\) and \\(6\\) the sum is \\(11\\), and two neighbours always add to an odd number.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "tier": "H",
    "question": "Three friends A, B and C each have one drink, one snack and one seat in a row of seats \\(1\\), \\(2\\) and \\(3\\), and no two share any of them. Seat \\(2\\) is next to seat \\(1\\) and to seat \\(3\\), and seats \\(1\\) and \\(3\\) are not next to each other. Which statement is true? Given: The apple eater drinks tea. Given: The apple eater does not sit in seat \\(1\\). Given: C sits in seat \\(2\\). Given: The milk drinker sits next to the bun eater. Given: B drinks milk.",
    "options": [
      {
        "text": "A sits in seat \\(1\\)",
        "correct": false,
        "feedback": "Chose A sits in seat \\(1\\). Read \"the apple eater does not sit in seat \\(1\\)\" as \"sits in seat \\(1\\)\", which puts A in seat \\(1\\). The clue rules seat \\(1\\) out for the apple eater, so A sits in seat \\(3\\).",
        "misconceptionId": "G8-CLUEREV:d3-A"
      },
      {
        "text": "C eats the bun",
        "correct": true,
        "feedback": "Correct. B drinks milk. The apple eater drinks tea, so it is not B, and if it were C in seat \\(2\\), no bun eater could sit next to B. So A eats the apple and sits in seat \\(3\\), B sits in seat \\(1\\), and the bun eater next to B is C."
      },
      {
        "text": "C eats the apple",
        "correct": false,
        "feedback": "Chose C eats the apple. Left the next-to clue unused, so C in seat \\(2\\) looked free to eat the apple. If C ate the apple, the milk drinker B in seat \\(1\\) or \\(3\\) would have no bun eater next to B, so C eats the bun.",
        "misconceptionId": "G8-CLUEREV:d3-C"
      },
      {
        "text": "B eats the bun",
        "correct": false,
        "feedback": "Chose B eats the bun. Read \"the milk drinker sits next to the bun eater\" as \"is the bun eater\", which makes B eat the bun. B drinks milk and sits next to the bun eater, so B is not the bun eater.",
        "misconceptionId": "G8-CLUEREV:d3-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a grid of three attributes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CLUEREV:d3-A",
        "description": "Chose A sits in seat \\(1\\)",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read \"the apple eater does not sit in seat \\(1\\)\" as \"sits in seat \\(1\\)\", which puts A in seat \\(1\\).",
        "remediation": "The clue rules seat \\(1\\) out for the apple eater, so A sits in seat \\(3\\)."
      },
      {
        "misconceptionId": "G8-CLUEREV:d3-C",
        "description": "Chose C eats the apple",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Left the next-to clue unused, so C in seat \\(2\\) looked free to eat the apple.",
        "remediation": "If C ate the apple, the milk drinker B in seat \\(1\\) or \\(3\\) would have no bun eater next to B, so C eats the bun."
      },
      {
        "misconceptionId": "G8-CLUEREV:d3-D",
        "description": "Chose B eats the bun",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read \"the milk drinker sits next to the bun eater\" as \"is the bun eater\", which makes B eat the bun.",
        "remediation": "B drinks milk and sits next to the bun eater, so B is not the bun eater."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "tier": "S",
    "question": "Each term of a pattern is twice the term before it, plus \\(1\\). The 4th term is \\(7\\). What is the 5th term?",
    "options": [
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Doubled the 4th term, \\(2 × 7 = 14\\), and left out the \\(1\\) that is added. The 5th term is \\(14 + 1\\), which is \\(15\\).",
        "misconceptionId": "G8-INCOMPLETE:d4-A"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Added \\(1\\) to the term first and then doubled, \\(2 × (7 + 1) = 16\\). The rule doubles the term and then adds \\(1\\), so \\(2 × 7 + 1\\), which is \\(15\\).",
        "misconceptionId": "G8-WRONGOP:d4-B"
      },
      {
        "text": "\\(15\\)",
        "correct": true,
        "feedback": "Correct. The 5th term is twice the 4th term plus \\(1\\), so \\(2 × 7 + 1\\), which is \\(15\\)."
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Added \\(1\\) to the 4th term, \\(7 + 1\\), which is \\(8\\), and left out the doubling. The rule doubles the term and then adds \\(1\\), so \\(2 × 7 + 1\\), which is \\(15\\).",
        "misconceptionId": "G8-INCOMPLETE:d4-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a stated recurrence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d4-A",
        "description": "Chose \\(14\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Doubled the 4th term, \\(2 × 7 = 14\\), and left out the \\(1\\) that is added.",
        "remediation": "The 5th term is \\(14 + 1\\), which is \\(15\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d4-B",
        "description": "Chose \\(16\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(1\\) to the term first and then doubled, \\(2 × (7 + 1) = 16\\).",
        "remediation": "The rule doubles the term and then adds \\(1\\), so \\(2 × 7 + 1\\), which is \\(15\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d4-D",
        "description": "Chose \\(8\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(1\\) to the 4th term, \\(7 + 1\\), which is \\(8\\), and left out the doubling.",
        "remediation": "The rule doubles the term and then adds \\(1\\), so \\(2 × 7 + 1\\), which is \\(15\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "tier": "H",
    "question": "What is the greatest number below \\(1\\,000\\) that leaves remainder \\(2\\) when divided by \\(4\\), leaves remainder \\(3\\) when divided by \\(5\\) and has digit sum \\(16\\)? The digit sum of \\(52\\) is \\(5 + 2\\), which is \\(7\\).",
    "options": [
      {
        "text": "\\(943\\)",
        "correct": false,
        "feedback": "Chose \\(943\\). Ignored the condition on division by \\(4\\): \\(943\\) leaves remainder \\(3\\) on division by \\(5\\) and has digit sum \\(16\\), but \\(943 ÷ 4\\) leaves remainder \\(3\\), not \\(2\\). All three conditions together give \\(718\\).",
        "misconceptionId": "G8-CONDITION:d5-A"
      },
      {
        "text": "\\(718\\)",
        "correct": true,
        "feedback": "Correct. The numbers that leave remainder \\(2\\) on division by \\(4\\) and \\(3\\) on division by \\(5\\) go \\(998\\), \\(978\\), \\(958\\) and so on, down by \\(20\\) each time. The first of them with digit sum \\(16\\) is \\(718\\), since \\(7 + 1 + 8\\), which is \\(16\\)."
      },
      {
        "text": "\\(998\\)",
        "correct": false,
        "feedback": "Chose \\(998\\). Ignored the digit sum: \\(998\\) leaves remainder \\(2\\) on division by \\(4\\) and \\(3\\) on division by \\(5\\), but its digit sum is \\(26\\), not \\(16\\). All three conditions together give \\(718\\).",
        "misconceptionId": "G8-CONDITION:d5-C"
      },
      {
        "text": "\\(907\\)",
        "correct": false,
        "feedback": "Chose \\(907\\). Swapped the remainders, \\(3\\) on division by \\(4\\) and \\(2\\) on division by \\(5\\), which \\(907\\) meets with digit sum \\(16\\). The question asks for remainder \\(2\\) on division by \\(4\\) and \\(3\\) on division by \\(5\\), which gives \\(718\\).",
        "misconceptionId": "G8-SWAP:d5-D"
      }
    ],
    "backward": "Grade \\(8\\) Chapter N1, multiples and remainders; the greatest or least number meeting remainder conditions is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers extremal divisibility.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CONDITION:d5-A",
        "description": "Chose \\(943\\)",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Ignored the condition on division by \\(4\\): \\(943\\) leaves remainder \\(3\\) on division by \\(5\\) and has digit sum \\(16\\), but \\(943 ÷ 4\\) leaves remainder \\(3\\), not \\(2\\).",
        "remediation": "All three conditions together give \\(718\\)."
      },
      {
        "misconceptionId": "G8-CONDITION:d5-C",
        "description": "Chose \\(998\\)",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Ignored the digit sum: \\(998\\) leaves remainder \\(2\\) on division by \\(4\\) and \\(3\\) on division by \\(5\\), but its digit sum is \\(26\\), not \\(16\\).",
        "remediation": "All three conditions together give \\(718\\)."
      },
      {
        "misconceptionId": "G8-SWAP:d5-D",
        "description": "Chose \\(907\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the remainders, \\(3\\) on division by \\(4\\) and \\(2\\) on division by \\(5\\), which \\(907\\) meets with digit sum \\(16\\).",
        "remediation": "The question asks for remainder \\(2\\) on division by \\(4\\) and \\(3\\) on division by \\(5\\), which gives \\(718\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis of deduction and patterns",
    "tier": "T",
    "question": "Five teams play each other once. A win scores \\(3\\) points, a draw \\(1\\) and a loss \\(0\\). A team is sure of a top-two place if it must have more points than at least three other teams. Which statement is true?",
    "options": [
      {
        "text": "A team with \\(8\\) points is sure of a top-two place, because teams level on points share the place",
        "correct": false,
        "feedback": "Chose A team with \\(8\\) points is sure of a top-two place, because teams level on points share the place. Let a tie count as sharing the place and gave \\(8\\) points. The question needs more points than at least three teams, so a tie does not count, and \\(8\\) can fail.",
        "misconceptionId": "G8-ATLEAST:d6-A"
      },
      {
        "text": "A team with \\(9\\) points is sure of a top-two place, because three wins are more than any other team can score",
        "correct": false,
        "feedback": "Chose A team with \\(9\\) points is sure of a top-two place, because three wins are more than any other team can score. Counted three wins as enough, \\(3 × 3 = 9\\). Teams can tie on \\(9\\) points, and a tie is not more points, so a team on \\(9\\) can fail to have more points than three others.",
        "misconceptionId": "G8-COUNT:d6-B"
      },
      {
        "text": "A team is sure of a top-two place only with \\(12\\) points, because it must win every game",
        "correct": false,
        "feedback": "Chose A team is sure of a top-two place only with \\(12\\) points, because it must win every game. Took the only sure total to be the top one, four wins, \\(4 × 3 = 12\\). Three wins and a draw, \\(10\\) points, already give more points than the three teams beaten, so \\(12\\) is not needed.",
        "misconceptionId": "G8-INCOMPLETE:d6-C"
      },
      {
        "text": "A team with \\(10\\) points is sure of a top-two place, but a team with \\(9\\) points is not",
        "correct": true,
        "feedback": "Correct. Three wins and a loss give \\(9\\) points, but three teams can beat each other in a circle and all beat the other two teams, so each of them finishes on \\(9\\) with only two teams below. Three wins and a draw give \\(10\\): the three teams beaten each lost a game, so each has at most \\(9\\), below \\(10\\). So \\(10\\) is sure and \\(9\\) is not."
      }
    ],
    "backward": "Earlier in this chapter a round robin and a least-total bound were each met; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers extremal reasoning.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ATLEAST:d6-A",
        "description": "Chose A team with \\(8\\) points is sure of a top-two place, because teams level on points share the place",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Let a tie count as sharing the place and gave \\(8\\) points.",
        "remediation": "The question needs more points than at least three teams, so a tie does not count, and \\(8\\) can fail."
      },
      {
        "misconceptionId": "G8-COUNT:d6-B",
        "description": "Chose A team with \\(9\\) points is sure of a top-two place, because three wins are more than any other team can score",
        "rootCause": "Counting Off-By-One — Counted three wins as enough, \\(3 × 3 = 9\\).",
        "remediation": "Teams can tie on \\(9\\) points, and a tie is not more points, so a team on \\(9\\) can fail to have more points than three others."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d6-C",
        "description": "Chose A team is sure of a top-two place only with \\(12\\) points, because it must win every game",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the only sure total to be the top one, four wins, \\(4 × 3 = 12\\).",
        "remediation": "Three wins and a draw, \\(10\\) points, already give more points than the three teams beaten, so \\(12\\) is not needed."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Statement puzzles",
    "tier": "H",
    "question": "Four people A, B, C and D are each a truth-teller or a liar. Each says whether two of the others differ in kind or are both liars. Which ONE of them is a liar? Given: A says: B and D are both liars. Given: B says: A and C are different kinds. Given: C says: A and D are different kinds. Given: D says: A and B are different kinds.",
    "options": [
      {
        "text": "A",
        "correct": true,
        "feedback": "Correct. If A told the truth, B and D would be liars. Then B's statement would be false, so A and C would be the same kind and C a truth-teller. But D is a liar, and D's statement \"A and B are different kinds\" would be true, which a liar cannot say. So A lies, and then B, C and D all fit as truth-tellers."
      },
      {
        "text": "B",
        "correct": false,
        "feedback": "Chose B. Supposed A tells the truth, so B and D are liars, and stopped there because no clash had appeared yet. Checking D's statement gives a clash: A and B would differ, which makes D's statement true. So A lies, not B.",
        "misconceptionId": "G8-SOLVEEND:d7-B"
      },
      {
        "text": "C",
        "correct": false,
        "feedback": "Chose C. Picked C as the speaker who sounds most suspicious, since C and D make the same kind of statement. If A lies, then A and D differ in kind, so C's statement is true and C is a truth-teller.",
        "misconceptionId": "G8-COUNTEREX:d7-C"
      },
      {
        "text": "D",
        "correct": false,
        "feedback": "Chose D. Read A's statement as true, so that D would be a liar. But A is the liar and A's statement is false, so B and D are not both liars, and D's statement that A and B differ is true, so D tells the truth.",
        "misconceptionId": "G8-COUNTEREX:d7-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers knights and knaves.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SOLVEEND:d7-B",
        "description": "Chose B",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Supposed A tells the truth, so B and D are liars, and stopped there because no clash had appeared yet.",
        "remediation": "Checking D's statement gives a clash: A and B would differ, which makes D's statement true. So A lies, not B."
      },
      {
        "misconceptionId": "G8-COUNTEREX:d7-C",
        "description": "Chose C",
        "rootCause": "Claim Accepted Without Checking It — Picked C as the speaker who sounds most suspicious, since C and D make the same kind of statement.",
        "remediation": "If A lies, then A and D differ in kind, so C's statement is true and C is a truth-teller."
      },
      {
        "misconceptionId": "G8-COUNTEREX:d7-D",
        "description": "Chose D",
        "rootCause": "Claim Accepted Without Checking It — Read A's statement as true, so that D would be a liar.",
        "remediation": "But A is the liar and A's statement is false, so B and D are not both liars, and D's statement that A and B differ is true, so D tells the truth."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "tier": "H",
    "question": "For every whole number from \\(1\\) to \\(60\\), which ONE statement is always true?",
    "options": [
      {
        "text": "If a number is a perfect square, then it leaves remainder \\(0\\) or \\(1\\) on division by \\(5\\)",
        "correct": false,
        "feedback": "Chose If a number is a perfect square, then it leaves remainder \\(0\\) or \\(1\\) on division by \\(5\\). Tested the squares \\(1\\) and \\(16\\) only, which leave remainder \\(1\\) on division by \\(5\\), and accepted the statement; \\(4\\) is a perfect square and leaves remainder \\(4\\).",
        "misconceptionId": "G8-ALWAYSTRUE:d8-A"
      },
      {
        "text": "If a number is a perfect square, then it leaves remainder \\(0\\) or \\(1\\) on division by \\(6\\)",
        "correct": false,
        "feedback": "Chose If a number is a perfect square, then it leaves remainder \\(0\\) or \\(1\\) on division by \\(6\\). Tested the squares \\(1\\), \\(36\\) and \\(49\\) only, which leave remainder \\(0\\) or \\(1\\) on division by \\(6\\), and accepted the statement; \\(4\\) is a perfect square and leaves remainder \\(4\\).",
        "misconceptionId": "G8-ALWAYSTRUE:d8-B"
      },
      {
        "text": "If a number is a perfect square, then it leaves remainder \\(0\\) or \\(1\\) on division by \\(4\\)",
        "correct": true,
        "feedback": "Correct. The perfect squares up to \\(60\\) are \\(1\\), \\(4\\), \\(9\\), \\(16\\), \\(25\\), \\(36\\) and \\(49\\), and they leave remainders \\(1\\), \\(0\\), \\(1\\), \\(0\\), \\(1\\), \\(0\\) and \\(1\\) on division by \\(4\\), so no square breaks the statement."
      },
      {
        "text": "If a number leaves remainder \\(0\\) or \\(1\\) on division by \\(4\\), then it is a perfect square",
        "correct": false,
        "feedback": "Chose If a number leaves remainder \\(0\\) or \\(1\\) on division by \\(4\\), then it is a perfect square. Swapped the two parts and treated the converse as the same statement; \\(5\\) leaves remainder \\(1\\) on division by \\(4\\) and is not a perfect square.",
        "misconceptionId": "G8-SWAP:d8-D"
      }
    ],
    "backward": "Chapter N1, multiples and divisibility; extended here beyond Stage 9 to deciding which statement about square numbers is always true.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ALWAYSTRUE:d8-A",
        "description": "Chose If a number is a perfect square, then it leaves remainder \\(0\\) or \\(1\\) on division by \\(5\\)",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Tested the squares \\(1\\) and \\(16\\) only, which leave remainder \\(1\\) on division by \\(5\\), and accepted the statement; \\(4\\) is a perfect square and leaves remainder \\(4\\).",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G8-ALWAYSTRUE:d8-B",
        "description": "Chose If a number is a perfect square, then it leaves remainder \\(0\\) or \\(1\\) on division by \\(6\\)",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Tested the squares \\(1\\), \\(36\\) and \\(49\\) only, which leave remainder \\(0\\) or \\(1\\) on division by \\(6\\), and accepted the statement; \\(4\\) is a perfect square and leaves remainder \\(4\\).",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G8-SWAP:d8-D",
        "description": "Chose If a number leaves remainder \\(0\\) or \\(1\\) on division by \\(4\\), then it is a perfect square",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two parts and treated the converse as the same statement; \\(5\\) leaves remainder \\(1\\) on division by \\(4\\) and is not a perfect square.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "tier": "T",
    "question": "Five teams play each other once. A win scores three points, a draw one point to each team and a loss none. Exactly four of the games end in a draw. How many points do the five teams win altogether?",
    "options": [
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Counted only the \\(6\\) games that had a winner, \\(6 × 3 = 18\\), and gave the \\(4\\) drawn games no points. Each drawn game gives \\(1\\) point to each team, so \\(2\\) points in all, and \\(4 × 2 = 8\\) more makes \\(26\\).",
        "misconceptionId": "G8-COUNT:d9-A"
      },
      {
        "text": "\\(26\\)",
        "correct": true,
        "feedback": "Correct. There are \\(5 × 4 ÷ 2 = 10\\) games and \\(4\\) of them are drawn, so \\(6\\) games have a winner. The \\(6\\) games with a winner give \\(6 × 3 = 18\\) points. The \\(4\\) drawn games give \\(4 × 2 = 8\\) points, so \\(18 + 8\\) is \\(26\\)."
      },
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). Counted each drawn game as \\(1\\) point in all, so \\(4\\) drawn games gave \\(4\\), and \\(18 + 4\\) is \\(22\\). A drawn game gives \\(1\\) point to each of two teams, so \\(2\\) points in all, and \\(18 + 8\\) is \\(26\\).",
        "misconceptionId": "G8-COUNT:d9-C"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Treated every one of the \\(10\\) games as having a winner, \\(10 × 3 = 30\\). The \\(4\\) drawn games give \\(2\\) points each, not \\(3\\), so the total is \\(6 × 3 + 4 × 2\\), which is \\(26\\).",
        "misconceptionId": "G8-PROBTOTAL:d9-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers points in a round robin with drawn games.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d9-A",
        "description": "Chose \\(18\\)",
        "rootCause": "Counting Off-By-One — Counted only the \\(6\\) games that had a winner, \\(6 × 3 = 18\\), and gave the \\(4\\) drawn games no points.",
        "remediation": "Each drawn game gives \\(1\\) point to each team, so \\(2\\) points in all, and \\(4 × 2 = 8\\) more makes \\(26\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d9-C",
        "description": "Chose \\(22\\)",
        "rootCause": "Counting Off-By-One — Counted each drawn game as \\(1\\) point in all, so \\(4\\) drawn games gave \\(4\\), and \\(18 + 4\\) is \\(22\\).",
        "remediation": "A drawn game gives \\(1\\) point to each of two teams, so \\(2\\) points in all, and \\(18 + 8\\) is \\(26\\)."
      },
      {
        "misconceptionId": "G8-PROBTOTAL:d9-D",
        "description": "Chose \\(30\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Treated every one of the \\(10\\) games as having a winner, \\(10 × 3 = 30\\).",
        "remediation": "The \\(4\\) drawn games give \\(2\\) points each, not \\(3\\), so the total is \\(6 × 3 + 4 × 2\\), which is \\(26\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "tier": "H",
    "question": "A pupil works out the 7th term of this pattern. Which line contains the first mistake? Terms: \\(3\\), \\(6\\), \\(11\\), \\(18\\) Line \\(1\\): The terms go up by \\(3\\), then \\(5\\), then \\(7\\), so the pattern adds \\(3\\) each time. Line \\(2\\): The 7th term is the 4th term plus \\(3\\) more steps of \\(3\\). Line \\(3\\): \\(3 × 3 = 9\\), and \\(18 + 9\\), which is \\(27\\). Line \\(4\\): So the 7th term is \\(27\\).",
    "options": [
      {
        "text": "Line \\(1\\)",
        "correct": true,
        "feedback": "Correct. Line \\(1\\) starts with true gaps, \\(3\\), \\(5\\), \\(7\\), but they are not all \\(3\\), so \"adds \\(3\\) each time\" is false. The gaps rise by \\(2\\), so the next gaps are \\(9\\), \\(11\\) and \\(13\\) and the 7th term is \\(18 + 9 + 11 + 13\\), which is \\(51\\). Lines \\(2\\) to \\(4\\) follow correctly from Line \\(1\\)."
      },
      {
        "text": "Line \\(2\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\). Counted the steps from the 4th term to the 7th term and found \\(3\\), so Line \\(2\\) is correct given Line \\(1\\). The first false line is Line \\(1\\), which says the pattern adds \\(3\\) each time.",
        "misconceptionId": "G8-COUNT:d10-B"
      },
      {
        "text": "Line \\(3\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\). Checked \\(3 × 3 = 9\\) and \\(18 + 9\\), which is \\(27\\), and found both are true, so Line \\(3\\) is correct given Line \\(2\\). The mistake is earlier, in Line \\(1\\).",
        "misconceptionId": "G8-OVERLAP:d10-C"
      },
      {
        "text": "Line \\(4\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\). Compared \\(27\\) with the true 7th term, \\(51\\), and blamed the last line. Line \\(4\\) only repeats Line \\(3\\), so the first false line is Line \\(1\\).",
        "misconceptionId": "G8-COMPARE:d10-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers finding the first mistake in a worked pattern.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d10-B",
        "description": "Chose Line \\(2\\)",
        "rootCause": "Counting Off-By-One — Counted the steps from the 4th term to the 7th term and found \\(3\\), so Line \\(2\\) is correct given Line \\(1\\).",
        "remediation": "The first false line is Line \\(1\\), which says the pattern adds \\(3\\) each time."
      },
      {
        "misconceptionId": "G8-OVERLAP:d10-C",
        "description": "Chose Line \\(3\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Checked \\(3 × 3 = 9\\) and \\(18 + 9\\), which is \\(27\\), and found both are true, so Line \\(3\\) is correct given Line \\(2\\).",
        "remediation": "The mistake is earlier, in Line \\(1\\)."
      },
      {
        "misconceptionId": "G8-COMPARE:d10-D",
        "description": "Chose Line \\(4\\)",
        "rootCause": "Values Not Actually Compared — Compared \\(27\\) with the true 7th term, \\(51\\), and blamed the last line.",
        "remediation": "Line \\(4\\) only repeats Line \\(3\\), so the first false line is Line \\(1\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "tier": "H",
    "question": "A learner finds the greatest number below \\(1\\,000\\) that leaves remainder \\(3\\) when divided by \\(4\\) and remainder \\(2\\) when divided by \\(5\\). Which line contains the first mistake? Line \\(1\\): The number \\(7\\) meets both conditions, and adding \\(20\\) keeps both, so the numbers are \\(7\\), \\(27\\), \\(47\\) and so on. Line \\(2\\): The greatest multiple of \\(20\\) below \\(1\\,000\\) is \\(980\\). Line \\(3\\): So the greatest number is \\(980 + 2\\), which is \\(982\\). Line \\(4\\): So \\(982\\) is the greatest number below \\(1\\,000\\) that meets both conditions.",
    "options": [
      {
        "text": "Line \\(1\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\). Marked Line \\(1\\) as wrong, but \\(7\\) does leave remainder \\(3\\) on division by \\(4\\) and remainder \\(2\\) on division by \\(5\\), and \\(20\\) is a multiple of both \\(4\\) and \\(5\\), so adding \\(20\\) keeps both. The first mistake is Line \\(3\\).",
        "misconceptionId": "G8-OVERLAP:d11-A"
      },
      {
        "text": "Line \\(2\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\). Marked Line \\(2\\) as wrong, but \\(20 × 49 = 980\\) and \\(20 × 50 = 1\\,000\\), so \\(980\\) is the greatest multiple of \\(20\\) below \\(1\\,000\\). The first mistake is Line \\(3\\).",
        "misconceptionId": "G8-COMPARE:d11-B"
      },
      {
        "text": "Line \\(4\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\). Marked Line \\(4\\) as wrong, but it only repeats the number from Line \\(3\\). The mistake is made earlier, in Line \\(3\\), where \\(2\\) is added to \\(980\\) instead of \\(7\\).",
        "misconceptionId": "G8-REPEATRULE:d11-C"
      },
      {
        "text": "Line \\(3\\)",
        "correct": true,
        "feedback": "Correct. Line \\(3\\) is the first false line: the numbers are \\(7\\) more than a multiple of \\(20\\), not \\(2\\) more. \\(982\\) leaves remainder \\(2\\) on division by \\(4\\), so the greatest number is \\(980 + 7\\), which is \\(987\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers checking an extremal argument line by line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:d11-A",
        "description": "Chose Line \\(1\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Marked Line \\(1\\) as wrong, but \\(7\\) does leave remainder \\(3\\) on division by \\(4\\) and remainder \\(2\\) on division by \\(5\\), and \\(20\\) is a multiple of both \\(4\\) and \\(5\\), so adding \\(20\\) keeps both.",
        "remediation": "The first mistake is Line \\(3\\)."
      },
      {
        "misconceptionId": "G8-COMPARE:d11-B",
        "description": "Chose Line \\(2\\)",
        "rootCause": "Values Not Actually Compared — Marked Line \\(2\\) as wrong, but \\(20 × 49 = 980\\) and \\(20 × 50 = 1\\,000\\), so \\(980\\) is the greatest multiple of \\(20\\) below \\(1\\,000\\).",
        "remediation": "The first mistake is Line \\(3\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:d11-C",
        "description": "Chose Line \\(4\\)",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Marked Line \\(4\\) as wrong, but it only repeats the number from Line \\(3\\).",
        "remediation": "The mistake is made earlier, in Line \\(3\\), where \\(2\\) is added to \\(980\\) instead of \\(7\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis of deduction and patterns",
    "tier": "H",
    "question": "Which line contains the first mistake? B always tells the truth. The first term of a pattern is \\(4\\) or \\(9\\), and each term is \\(7\\) more than the one before. A says: The first term is \\(9\\). B says: A is a liar. Find the 6th term. Line \\(1\\): B tells the truth, so A is a liar. Line \\(2\\): A’s statement is false, so the first term is \\(4\\). Line \\(3\\): The 6th term is \\(4 + 6 × 7 = 46\\). Line \\(4\\): Check: \\(46 − 4 = 42\\), which is \\(6 × 7\\).",
    "options": [
      {
        "text": "Line \\(4\\) (Check: \\(46 − 4 = 42\\), which is \\(6 × 7\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (Check: \\(46 − 4 = 42\\), which is \\(6 × 7\\)). Placed the mistake one line late. The check \\(46 − 4 = 42\\) is true and equals \\(6 × 7\\), so it follows from Line \\(3\\), which is where the number of additions goes wrong.",
        "misconceptionId": "G8-INVERSE:d12-A"
      },
      {
        "text": "Line \\(1\\) (B tells the truth, so A is a liar)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (B tells the truth, so A is a liar). Doubted the first deduction. B always tells the truth and says A is a liar, so A is a liar and Line \\(1\\) is right. The error comes later, in Line \\(3\\).",
        "misconceptionId": "G8-OTHER:d12-B"
      },
      {
        "text": "Line \\(3\\) (The 6th term is \\(4 + 6 × 7 = 46\\))",
        "correct": true,
        "feedback": "Correct. The 6th term is the first term plus \\(5\\) additions of \\(7\\), not \\(6\\), so it is \\(4 + 5 × 7 = 39\\), not \\(46\\). Line \\(3\\) uses the term number as the number of additions. Lines \\(1\\) and \\(2\\) are right: B tells the truth, A is a liar, and the first term is \\(4\\)."
      },
      {
        "text": "Line \\(2\\) (A’s statement is false, so the first term is \\(4\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (A’s statement is false, so the first term is \\(4\\)). Doubted the second deduction. A is a liar, so A’s statement that the first term is \\(9\\) is false, and with only \\(4\\) and \\(9\\) possible the first term is \\(4\\). Line \\(2\\) is right.",
        "misconceptionId": "G8-INCOMPLETE:d12-D"
      }
    ],
    "backward": "Earlier in this chapter a worked statement puzzle and a worked pattern were each met; Stage 9 Chapter 9 covers term-to-term rules and the nth term of a linear pattern; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers deduction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INVERSE:d12-A",
        "description": "Chose Line \\(4\\) (Check: \\(46 − 4 = 42\\), which is \\(6 × 7\\))",
        "rootCause": "Inverse Operation Not Used to Check — Placed the mistake one line late.",
        "remediation": "The check \\(46 − 4 = 42\\) is true and equals \\(6 × 7\\), so it follows from Line \\(3\\), which is where the number of additions goes wrong."
      },
      {
        "misconceptionId": "G8-OTHER:d12-B",
        "description": "Chose Line \\(1\\) (B tells the truth, so A is a liar)",
        "rootCause": "Not Yet Grouped (Grade 8) — Doubted the first deduction.",
        "remediation": "B always tells the truth and says A is a liar, so A is a liar and Line \\(1\\) is right. The error comes later, in Line \\(3\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d12-D",
        "description": "Chose Line \\(2\\) (A’s statement is false, so the first term is \\(4\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Doubted the second deduction.",
        "remediation": "A is a liar, so A’s statement that the first term is \\(9\\) is false, and with only \\(4\\) and \\(9\\) possible the first term is \\(4\\). Line \\(2\\) is right."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Statement puzzles",
    "tier": "T",
    "question": "A secret whole number is between \\(1\\) and \\(99\\). Four statements are made about it. Can all four be true at the same time? Choose the correct answer. Given: Statement \\(1\\): The number is a multiple of \\(4\\). Given: Statement \\(2\\): The number is a multiple of \\(9\\). Given: Statement \\(3\\): The number is greater than \\(40\\). Given: Statement \\(4\\): The number is less than \\(70\\).",
    "options": [
      {
        "text": "No, statements \\(1\\) and \\(2\\) conflict, because no number is a multiple of both \\(4\\) and \\(9\\)",
        "correct": false,
        "feedback": "Chose No, statements \\(1\\) and \\(2\\) conflict, because no number is a multiple of both \\(4\\) and \\(9\\). Thought a multiple of \\(4\\) and a multiple of \\(9\\) cannot be the same number. But \\(36\\) and \\(72\\) are multiples of both, so statements \\(1\\) and \\(2\\) can both be true.",
        "misconceptionId": "G8-MULTIPLES:d13-A"
      },
      {
        "text": "Yes, all four can be true, because each statement can be true on its own",
        "correct": false,
        "feedback": "Chose Yes, all four can be true, because each statement can be true on its own. Saw that each statement can be true and that every pair fits, and concluded all four can be true. Pairs fitting does not make four fit: the multiples of both \\(4\\) and \\(9\\) are \\(36\\) and \\(72\\), and neither is between \\(40\\) and \\(70\\).",
        "misconceptionId": "G8-COUNTEREX:d13-B"
      },
      {
        "text": "No, every two can be true together but all four cannot",
        "correct": true,
        "feedback": "Correct. The numbers that are multiples of both \\(4\\) and \\(9\\) are \\(36\\) and \\(72\\), and neither is between \\(40\\) and \\(70\\). So statements \\(1\\), \\(2\\), \\(3\\) and \\(4\\) cannot all be true. Every pair does fit: \\(36\\) or \\(72\\) for \\(1\\) and \\(2\\), \\(44\\) for \\(1\\) and \\(3\\), \\(45\\) for \\(2\\) and \\(3\\), \\(45\\) for \\(3\\) and \\(4\\), and so on."
      },
      {
        "text": "No, statements \\(3\\) and \\(4\\) conflict, because one says greater and the other says less",
        "correct": false,
        "feedback": "Chose No, statements \\(3\\) and \\(4\\) conflict, because one says greater and the other says less. Thought \"greater than \\(40\\)\" and \"less than \\(70\\)\" point opposite ways. But \\(41\\) to \\(69\\) are greater than \\(40\\) and less than \\(70\\), so statements \\(3\\) and \\(4\\) can both be true.",
        "misconceptionId": "G8-WRONGOP:d13-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers checking whether statements can all be true.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MULTIPLES:d13-A",
        "description": "Chose No, statements \\(1\\) and \\(2\\) conflict, because no number is a multiple of both \\(4\\) and \\(9\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Thought a multiple of \\(4\\) and a multiple of \\(9\\) cannot be the same number.",
        "remediation": "But \\(36\\) and \\(72\\) are multiples of both, so statements \\(1\\) and \\(2\\) can both be true."
      },
      {
        "misconceptionId": "G8-COUNTEREX:d13-B",
        "description": "Chose Yes, all four can be true, because each statement can be true on its own",
        "rootCause": "Claim Accepted Without Checking It — Saw that each statement can be true and that every pair fits, and concluded all four can be true.",
        "remediation": "Pairs fitting does not make four fit: the multiples of both \\(4\\) and \\(9\\) are \\(36\\) and \\(72\\), and neither is between \\(40\\) and \\(70\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d13-D",
        "description": "Chose No, statements \\(3\\) and \\(4\\) conflict, because one says greater and the other says less",
        "rootCause": "Wrong Operation Substituted — Thought \"greater than \\(40\\)\" and \"less than \\(70\\)\" point opposite ways.",
        "remediation": "But \\(41\\) to \\(69\\) are greater than \\(40\\) and less than \\(70\\), so statements \\(3\\) and \\(4\\) can both be true."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "tier": "C",
    "question": "A condition is sufficient if it is enough on its own, and necessary if every pupil who joins must meet it. Which statement is correct? Given: A pupil joins the quiz exactly when the pupil has a signed slip and a score of at least \\(40\\).",
    "options": [
      {
        "text": "A signed slip is necessary but not sufficient for joining",
        "correct": true,
        "feedback": "Correct. Every pupil who joins has a signed slip, so the slip is needed; a pupil with a slip and a score below \\(40\\) does not join, so the slip is not enough."
      },
      {
        "text": "A signed slip is both necessary and sufficient for joining",
        "correct": false,
        "feedback": "Chose A signed slip is both necessary and sufficient for joining. Ignored the score; a pupil with a signed slip and a score below \\(40\\) does not join, so the slip alone is not enough and is not the whole condition.",
        "misconceptionId": "G8-CONDITION:d14-B"
      },
      {
        "text": "A score of at least \\(40\\) is sufficient but not necessary for joining",
        "correct": false,
        "feedback": "Chose A score of at least \\(40\\) is sufficient but not necessary for joining. Applied sufficient to the score alone; a pupil with a score of \\(45\\) and no signed slip does not join, so the score alone is not enough.",
        "misconceptionId": "G8-ARITH:d14-C"
      },
      {
        "text": "A signed slip is sufficient but not necessary for joining",
        "correct": false,
        "feedback": "Chose A signed slip is sufficient but not necessary for joining. Swapped necessary and sufficient; a pupil with a signed slip and a score below \\(40\\) does not join, so the slip alone is not enough.",
        "misconceptionId": "G8-SWAP:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers necessary and sufficient conditions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CONDITION:d14-B",
        "description": "Chose A signed slip is both necessary and sufficient for joining",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Ignored the score; a pupil with a signed slip and a score below \\(40\\) does not join, so the slip alone is not enough and is not the whole condition.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G8-ARITH:d14-C",
        "description": "Chose A score of at least \\(40\\) is sufficient but not necessary for joining",
        "rootCause": "Computation Error — Applied sufficient to the score alone; a pupil with a score of \\(45\\) and no signed slip does not join, so the score alone is not enough.",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G8-SWAP:d14-D",
        "description": "Chose A signed slip is sufficient but not necessary for joining",
        "rootCause": "Values Swapped (Order Confused) — Swapped necessary and sufficient; a pupil with a signed slip and a score below \\(40\\) does not join, so the slip alone is not enough.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "tier": "H",
    "question": "Six runners A, B, C, D, E and F finish a race with no ties. Which list shows exactly the positions in which C could finish? Given: A finished directly before F. Given: B finished directly before E. Given: C finished before D. Given: D did not finish next to F.",
    "options": [
      {
        "text": "1st or 3rd",
        "correct": false,
        "feedback": "Chose 1st or 3rd. Read \"D did not finish next to F\" as \"D finished somewhere before F\", which cuts the places for C. D can finish after F, just not right after it, so C can also be 5th.",
        "misconceptionId": "G8-CLUEREV:d15-A"
      },
      {
        "text": "2nd, 4th or 6th",
        "correct": false,
        "feedback": "Chose 2nd, 4th or 6th. Gave the places for D, the runner C must finish before, in place of those for C. C finishes before D, so C is never 6th, and C can be 1st.",
        "misconceptionId": "G8-OTHER:d15-B"
      },
      {
        "text": "1st, 2nd, 3rd, 4th or 5th",
        "correct": false,
        "feedback": "Chose 1st, 2nd, 3rd, 4th or 5th. Read \"directly before\" as \"before\", so the pairs came apart and C seemed free in any place before the last. A and F, and B and E, finish side by side, so C cannot be 2nd or 4th.",
        "misconceptionId": "G8-CLUEREV:d15-C"
      },
      {
        "text": "1st, 3rd or 5th",
        "correct": true,
        "feedback": "Correct. A and F finish side by side, and B and E finish side by side, so there are two pairs and the single runners C and D. C is before D and D is not right after the A-F pair, which leaves C 1st, 3rd or 5th."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers which positions a person can hold.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CLUEREV:d15-A",
        "description": "Chose 1st or 3rd",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read \"D did not finish next to F\" as \"D finished somewhere before F\", which cuts the places for C.",
        "remediation": "D can finish after F, just not right after it, so C can also be 5th."
      },
      {
        "misconceptionId": "G8-OTHER:d15-B",
        "description": "Chose 2nd, 4th or 6th",
        "rootCause": "Not Yet Grouped (Grade 8) — Gave the places for D, the runner C must finish before, in place of those for C.",
        "remediation": "C finishes before D, so C is never 6th, and C can be 1st."
      },
      {
        "misconceptionId": "G8-CLUEREV:d15-C",
        "description": "Chose 1st, 2nd, 3rd, 4th or 5th",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read \"directly before\" as \"before\", so the pairs came apart and C seemed free in any place before the last.",
        "remediation": "A and F, and B and E, finish side by side, so C cannot be 2nd or 4th."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "tier": "T",
    "question": "A table gives the first four values of a pattern in which the gaps between neighbouring values rise by the same amount. What is the value when \\(n\\) is \\(8\\)? Terms: \\(0\\) | \\(5\\); \\(1\\) | \\(6\\); \\(2\\) | \\(9\\); \\(3\\) | \\(14\\)",
    "options": [
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Used the rise in the gaps, \\(2\\), as if it were the gap, and added it \\(5\\) times, \\(14 + 5 × 2\\), which is \\(24\\). The gaps themselves grow, \\(7\\), \\(9\\), \\(11\\), \\(13\\), \\(15\\), so \\(n = 8\\) gives \\(69\\).",
        "misconceptionId": "G8-WRONGOP:d16-A"
      },
      {
        "text": "\\(69\\)",
        "correct": true,
        "feedback": "Correct. The gaps are \\(1\\), \\(3\\), \\(5\\), so they rise by \\(2\\). The table starts at \\(n = 0\\), so \\(n = 8\\) is the 9th value. After \\(14\\) at \\(n = 3\\) the values are \\(21\\), \\(30\\), \\(41\\), \\(54\\) and \\(69\\), adding the gaps \\(7\\), \\(9\\), \\(11\\), \\(13\\) and \\(15\\) (\\(54 + 15\\), which is \\(69\\))."
      },
      {
        "text": "\\(39\\)",
        "correct": false,
        "feedback": "Chose \\(39\\). Kept the last gap of \\(5\\) for every step, \\(14 + 5 × 5\\), which is \\(39\\). The gaps keep rising, \\(7\\), \\(9\\), \\(11\\), \\(13\\), \\(15\\), so \\(n = 8\\) gives \\(69\\).",
        "misconceptionId": "G8-RULE:d16-C"
      },
      {
        "text": "\\(54\\)",
        "correct": false,
        "feedback": "Chose \\(54\\). Counted \\(n = 8\\) as the 8th value, but the table starts at \\(n = 0\\), so the 8th value is \\(n = 7\\), which is \\(54\\). The value for \\(n = 8\\) is one step on, \\(54 + 15\\), which is \\(69\\).",
        "misconceptionId": "G8-COUNT:d16-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a constant second difference.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:d16-A",
        "description": "Chose \\(24\\)",
        "rootCause": "Wrong Operation Substituted — Used the rise in the gaps, \\(2\\), as if it were the gap, and added it \\(5\\) times, \\(14 + 5 × 2\\), which is \\(24\\).",
        "remediation": "The gaps themselves grow, \\(7\\), \\(9\\), \\(11\\), \\(13\\), \\(15\\), so \\(n = 8\\) gives \\(69\\)."
      },
      {
        "misconceptionId": "G8-RULE:d16-C",
        "description": "Chose \\(39\\)",
        "rootCause": "Sequence Rule Misread — Kept the last gap of \\(5\\) for every step, \\(14 + 5 × 5\\), which is \\(39\\).",
        "remediation": "The gaps keep rising, \\(7\\), \\(9\\), \\(11\\), \\(13\\), \\(15\\), so \\(n = 8\\) gives \\(69\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d16-D",
        "description": "Chose \\(54\\)",
        "rootCause": "Counting Off-By-One — Counted \\(n = 8\\) as the 8th value, but the table starts at \\(n = 0\\), so the 8th value is \\(n = 7\\), which is \\(54\\).",
        "remediation": "The value for \\(n = 8\\) is one step on, \\(54 + 15\\), which is \\(69\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "tier": "C",
    "question": "What is the least number that leaves remainder \\(1\\) when divided by \\(5\\), leaves remainder \\(2\\) when divided by \\(7\\) and has digit sum \\(13\\)? The digit sum of \\(52\\) is \\(5 + 2\\), which is \\(7\\).",
    "options": [
      {
        "text": "\\(436\\)",
        "correct": true,
        "feedback": "Correct. The numbers that leave remainder \\(1\\) on division by \\(5\\) and \\(2\\) on division by \\(7\\) go \\(16\\), \\(51\\), \\(86\\), \\(121\\) and so on, up by \\(35\\) each time. The first of them with digit sum \\(13\\) is \\(436\\), since \\(4 + 3 + 6\\) is \\(13\\)."
      },
      {
        "text": "\\(76\\)",
        "correct": false,
        "feedback": "Chose \\(76\\). Ignored the condition on division by \\(7\\): \\(76\\) leaves remainder \\(1\\) on division by \\(5\\) and has digit sum \\(13\\), but \\(76 ÷ 7\\) leaves remainder \\(6\\), not \\(2\\). All three conditions give \\(436\\).",
        "misconceptionId": "G8-CONDITION:d17-B"
      },
      {
        "text": "\\(337\\)",
        "correct": false,
        "feedback": "Chose \\(337\\). Swapped the remainders, \\(2\\) on division by \\(5\\) and \\(1\\) on division by \\(7\\), which \\(337\\) meets with digit sum \\(13\\). The question asks for remainder \\(1\\) on division by \\(5\\) and \\(2\\) on division by \\(7\\), which gives \\(436\\).",
        "misconceptionId": "G8-SWAP:d17-C"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Ignored the digit sum: \\(16\\) leaves remainder \\(1\\) on division by \\(5\\) and \\(2\\) on division by \\(7\\), but its digit sum is \\(7\\), not \\(13\\). All three conditions give \\(436\\).",
        "misconceptionId": "G8-CONDITION:d17-D"
      }
    ],
    "backward": "Grade \\(8\\) Chapter N1, multiples and remainders; the greatest or least number meeting remainder conditions is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers extremal divisibility.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CONDITION:d17-B",
        "description": "Chose \\(76\\)",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Ignored the condition on division by \\(7\\): \\(76\\) leaves remainder \\(1\\) on division by \\(5\\) and has digit sum \\(13\\), but \\(76 ÷ 7\\) leaves remainder \\(6\\), not \\(2\\).",
        "remediation": "All three conditions give \\(436\\)."
      },
      {
        "misconceptionId": "G8-SWAP:d17-C",
        "description": "Chose \\(337\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the remainders, \\(2\\) on division by \\(5\\) and \\(1\\) on division by \\(7\\), which \\(337\\) meets with digit sum \\(13\\).",
        "remediation": "The question asks for remainder \\(1\\) on division by \\(5\\) and \\(2\\) on division by \\(7\\), which gives \\(436\\)."
      },
      {
        "misconceptionId": "G8-CONDITION:d17-D",
        "description": "Chose \\(16\\)",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Ignored the digit sum: \\(16\\) leaves remainder \\(1\\) on division by \\(5\\) and \\(2\\) on division by \\(7\\), but its digit sum is \\(7\\), not \\(13\\).",
        "remediation": "All three conditions give \\(436\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis of deduction and patterns",
    "tier": "C",
    "question": "Each term of a pattern is the sum of the two terms before it. The 6th term is \\(377\\) and the 7th term is \\(610\\). What is the 3rd term?",
    "options": [
      {
        "text": "\\(233\\)",
        "correct": false,
        "feedback": "Chose \\(233\\). Stopped after one backward step, \\(610 − 377 = 233\\), which is the 5th term. Two more steps are needed: \\(377 − 233 = 144\\), then \\(233 − 144 = 89\\).",
        "misconceptionId": "G8-STEPCOUNT:d18-A"
      },
      {
        "text": "\\(144\\)",
        "correct": false,
        "feedback": "Chose \\(144\\). Stopped after two backward steps, \\(377 − 233 = 144\\), which is the 4th term. One more step gives the 3rd term: \\(233 − 144 = 89\\).",
        "misconceptionId": "G8-STEPCOUNT:d18-B"
      },
      {
        "text": "\\(89\\)",
        "correct": true,
        "feedback": "Correct. Each term before the 7th is the difference of the two after it. The 5th term is \\(610 − 377 = 233\\), the 4th is \\(377 − 233 = 144\\), and the 3rd is \\(233 − 144 = 89\\)."
      },
      {
        "text": "\\(55\\)",
        "correct": false,
        "feedback": "Chose \\(55\\). Went one step too far, \\(144 − 89 = 55\\), which is the 2nd term. The question asks for the 3rd term, which is \\(233 − 144 = 89\\).",
        "misconceptionId": "G8-STEPCOUNT:d18-D"
      }
    ],
    "backward": "Earlier in this chapter working backwards and a stated recurrence were each met; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers working back through a recurrence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-STEPCOUNT:d18-A",
        "description": "Chose \\(233\\)",
        "rootCause": "Counting Pattern Step Misapplied — Stopped after one backward step, \\(610 − 377 = 233\\), which is the 5th term.",
        "remediation": "Two more steps are needed: \\(377 − 233 = 144\\), then \\(233 − 144 = 89\\)."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:d18-B",
        "description": "Chose \\(144\\)",
        "rootCause": "Counting Pattern Step Misapplied — Stopped after two backward steps, \\(377 − 233 = 144\\), which is the 4th term.",
        "remediation": "One more step gives the 3rd term: \\(233 − 144 = 89\\)."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:d18-D",
        "description": "Chose \\(55\\)",
        "rootCause": "Counting Pattern Step Misapplied — Went one step too far, \\(144 − 89 = 55\\), which is the 2nd term.",
        "remediation": "The question asks for the 3rd term, which is \\(233 − 144 = 89\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Statement puzzles",
    "tier": "H",
    "question": "Four people A, B, C and D are each a truth-teller or a liar. Each says something about how many of the four are liars. How many of the four are liars? Given: A says: At least \\(2\\) of us are liars. Given: B says: Exactly \\(2\\) of us are liars. Given: C says: At most \\(1\\) of us is a liar. Given: D says: At most \\(2\\) of us are liars.",
    "options": [
      {
        "text": "One",
        "correct": false,
        "feedback": "Chose One. Counted the truth-tellers instead of the liars. Only A tells the truth, and the other three are liars, so the number of liars is \\(3\\).",
        "misconceptionId": "G8-COUNT:d19-A"
      },
      {
        "text": "Two",
        "correct": false,
        "feedback": "Chose Two. Took B's claim of exactly \\(2\\) as true. Then A and D would also be true and C false, which makes only \\(1\\) liar, not \\(2\\), a clash. So B lies.",
        "misconceptionId": "G8-ATLEAST:d19-B"
      },
      {
        "text": "Four",
        "correct": false,
        "feedback": "Chose Four. Assumed everyone lies because the claims disagree. But if all four lied, A's claim of at least \\(2\\) liars would be true, a clash.",
        "misconceptionId": "G8-COUNTEREX:d19-C"
      },
      {
        "text": "Three",
        "correct": true,
        "feedback": "Correct. Tested each possible number of liars. With \\(1\\) liar, A would lie and B, C and D would be \\(3\\) truth-tellers, but B's claim of exactly \\(2\\) would then be false, a clash. With \\(2\\) liars, C is the only liar, which is a clash. With \\(3\\) liars, A tells the truth and B, C and D lie, which fits, and \\(0\\) or \\(4\\) liars fail at A's claim. So \\(3\\) are liars."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers puzzles about how many speakers are liars.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d19-A",
        "description": "Chose One",
        "rootCause": "Counting Off-By-One — Counted the truth-tellers instead of the liars.",
        "remediation": "Only A tells the truth, and the other three are liars, so the number of liars is \\(3\\)."
      },
      {
        "misconceptionId": "G8-ATLEAST:d19-B",
        "description": "Chose Two",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Took B's claim of exactly \\(2\\) as true.",
        "remediation": "Then A and D would also be true and C false, which makes only \\(1\\) liar, not \\(2\\), a clash. So B lies."
      },
      {
        "misconceptionId": "G8-COUNTEREX:d19-C",
        "description": "Chose Four",
        "rootCause": "Claim Accepted Without Checking It — Assumed everyone lies because the claims disagree.",
        "remediation": "But if all four lied, A's claim of at least \\(2\\) liars would be true, a clash."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "tier": "T",
    "question": "Over the four pupils in the table, which ONE statement is NOT always true? Table: Pupil, Maths, Science, Art | A, pass, pass, pass | B, pass, pass, fail | C, fail, pass, fail | D, fail, fail, fail",
    "options": [
      {
        "text": "If a pupil passed Art, then the pupil passed Maths",
        "correct": false,
        "feedback": "Chose If a pupil passed Art, then the pupil passed Maths. Took pupil C, who failed Maths, as a counterexample; C also failed Art, so the if part of the statement fails and C does not break it.",
        "misconceptionId": "G8-COUNTEREX:d20-A"
      },
      {
        "text": "If a pupil passed Science, then the pupil passed Maths",
        "correct": true,
        "feedback": "Correct. Pupil C passed Science and failed Maths, so C meets the if part and breaks the then part; the statement is not always true."
      },
      {
        "text": "If a pupil failed Science, then the pupil failed Art",
        "correct": false,
        "feedback": "Chose If a pupil failed Science, then the pupil failed Art. Read A's Science result as a fail and so took A as a counterexample; A passed Science, and the only pupil who failed Science is D, who also failed Art.",
        "misconceptionId": "G8-INCOMPLETE:d20-C"
      },
      {
        "text": "If a pupil passed Maths, then the pupil passed Science",
        "correct": false,
        "feedback": "Chose If a pupil passed Maths, then the pupil passed Science. Read the statement as its converse, if a pupil passed Science then the pupil passed Maths; the statement given is about pupils who passed Maths, A and B, and both passed Science.",
        "misconceptionId": "G8-OVERLAP:d20-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers deciding which statement is not always true.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNTEREX:d20-A",
        "description": "Chose If a pupil passed Art, then the pupil passed Maths",
        "rootCause": "Claim Accepted Without Checking It — Took pupil C, who failed Maths, as a counterexample; C also failed Art, so the if part of the statement fails and C does not break it.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d20-C",
        "description": "Chose If a pupil failed Science, then the pupil failed Art",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read A's Science result as a fail and so took A as a counterexample; A passed Science, and the only pupil who failed Science is D, who also failed Art.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-OVERLAP:d20-D",
        "description": "Chose If a pupil passed Maths, then the pupil passed Science",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Read the statement as its converse, if a pupil passed Science then the pupil passed Maths; the statement given is about pupils who passed Maths, A and B, and both passed Science.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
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
    "question": "A class of \\(30\\) pupils each plays chess, football, both or neither. Four statements are made about the class. Can all four be true at the same time? Choose the correct answer. Given: Statement \\(1\\): \\(20\\) pupils play chess. Given: Statement \\(2\\): \\(18\\) pupils play football. Given: Statement \\(3\\): At most \\(6\\) pupils play both games. Given: Statement \\(4\\): At least \\(3\\) pupils play both games.",
    "options": [
      {
        "text": "No, statements \\(1\\) and \\(2\\) conflict, because \\(20\\) and \\(18\\) add to more than \\(30\\)",
        "correct": false,
        "feedback": "Chose No, statements \\(1\\) and \\(2\\) conflict, because \\(20\\) and \\(18\\) add to more than \\(30\\). Added \\(20\\) and \\(18\\) as if no pupil plays both games. Pupils can play both, so \\(20\\) chess players and \\(18\\) football players fit among \\(30\\) pupils when at least \\(8\\) play both. Statements \\(1\\) and \\(2\\) can both be true.",
        "misconceptionId": "G8-OVERLAP:r1-A"
      },
      {
        "text": "Yes, all four can be true, because \\(20\\) and \\(18\\) are each less than \\(30\\)",
        "correct": false,
        "feedback": "Chose Yes, all four can be true, because \\(20\\) and \\(18\\) are each less than \\(30\\). Compared each count with \\(30\\) and found each is possible. But \\(20\\) chess players and \\(18\\) football players share at least \\(20 + 18 − 30 = 8\\) pupils, and statement \\(3\\) allows at most \\(6\\), so all four cannot be true.",
        "misconceptionId": "G8-COMPARE:r1-B"
      },
      {
        "text": "No, every two can be true together but all four cannot, because at least \\(8\\) must play both",
        "correct": true,
        "feedback": "Correct. \\(20\\) chess players and \\(18\\) football players make \\(38\\) places among \\(30\\) pupils, so at least \\(38 − 30 = 8\\) pupils play both. Statement \\(3\\) allows at most \\(6\\), so statements \\(1\\), \\(2\\) and \\(3\\) cannot all be true, and so all four cannot. Every two can fit, such as \\(1\\) and \\(3\\) with \\(5\\) playing both, and statement \\(4\\) is no help."
      },
      {
        "text": "No, statements \\(2\\) and \\(3\\) conflict, because \\(18\\) football players means more than \\(6\\) play both",
        "correct": false,
        "feedback": "Chose No, statements \\(2\\) and \\(3\\) conflict, because \\(18\\) football players means more than \\(6\\) play both. Took the \\(18\\) football players as the pupils who play both. Football players need not all play chess, so statement \\(2\\) alone allows \\(0\\) pupils to play both, and statements \\(2\\) and \\(3\\) can both be true.",
        "misconceptionId": "G8-OVERLAP:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking whether statements can all be true when every pair fits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:r1-A",
        "description": "Chose No, statements \\(1\\) and \\(2\\) conflict, because \\(20\\) and \\(18\\) add to more than \\(30\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added \\(20\\) and \\(18\\) as if no pupil plays both games.",
        "remediation": "Pupils can play both, so \\(20\\) chess players and \\(18\\) football players fit among \\(30\\) pupils when at least \\(8\\) play both. Statements \\(1\\) and \\(2\\) can both be true."
      },
      {
        "misconceptionId": "G8-COMPARE:r1-B",
        "description": "Chose Yes, all four can be true, because \\(20\\) and \\(18\\) are each less than \\(30\\)",
        "rootCause": "Values Not Actually Compared — Compared each count with \\(30\\) and found each is possible.",
        "remediation": "But \\(20\\) chess players and \\(18\\) football players share at least \\(20 + 18 − 30 = 8\\) pupils, and statement \\(3\\) allows at most \\(6\\), so all four cannot be true."
      },
      {
        "misconceptionId": "G8-OVERLAP:r1-D",
        "description": "Chose No, statements \\(2\\) and \\(3\\) conflict, because \\(18\\) football players means more than \\(6\\) play both",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the \\(18\\) football players as the pupils who play both.",
        "remediation": "Football players need not all play chess, so statement \\(2\\) alone allows \\(0\\) pupils to play both, and statements \\(2\\) and \\(3\\) can both be true."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "question": "Which ONE statement about any pair of different whole numbers from \\(1\\) to \\(9\\) is NOT always true?",
    "options": [
      {
        "text": "If both numbers are even, then their product is a multiple of \\(4\\)",
        "correct": false,
        "feedback": "Chose If both numbers are even, then their product is a multiple of \\(4\\). Tried the pair \\(2\\) and \\(3\\), whose product \\(6\\) is not a multiple of \\(4\\), and judged the statement false; \\(3\\) is odd, so that pair does not meet the if part, and every pair of even numbers has a product that is a multiple of \\(4\\).",
        "misconceptionId": "G8-COUNTEREX:r2-A"
      },
      {
        "text": "If both numbers are odd, then their sum is even",
        "correct": false,
        "feedback": "Chose If both numbers are odd, then their sum is even. Read the statement as its converse, if the sum is even then both numbers are odd, which \\(2\\) and \\(4\\) break; the statement given is about pairs of odd numbers, whose sum is always even.",
        "misconceptionId": "G8-OVERLAP:r2-B"
      },
      {
        "text": "If the sum of the two numbers is odd, then their product is even",
        "correct": false,
        "feedback": "Chose If the sum of the two numbers is odd, then their product is even. Looked for the statement that is always true and chose it; this question asks for the statement that is NOT always true, and an odd sum always comes from one even and one odd number.",
        "misconceptionId": "G8-WRONGQ:r2-C"
      },
      {
        "text": "If the sum of the two numbers is even, then both numbers are even",
        "correct": true,
        "feedback": "Correct. The pair \\(1\\) and \\(3\\) has an even sum, \\(4\\), and neither number is even, so the statement is not always true."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding which statement is not always true.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNTEREX:r2-A",
        "description": "Chose If both numbers are even, then their product is a multiple of \\(4\\)",
        "rootCause": "Claim Accepted Without Checking It — Tried the pair \\(2\\) and \\(3\\), whose product \\(6\\) is not a multiple of \\(4\\), and judged the statement false; \\(3\\) is odd, so that pair does not meet the if part, and every pair of even numbers has a product that is a multiple of \\(4\\).",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G8-OVERLAP:r2-B",
        "description": "Chose If both numbers are odd, then their sum is even",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Read the statement as its converse, if the sum is even then both numbers are odd, which \\(2\\) and \\(4\\) break; the statement given is about pairs of odd numbers, whose sum is always even.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-WRONGQ:r2-C",
        "description": "Chose If the sum of the two numbers is odd, then their product is even",
        "rootCause": "Wrong Value Reported — Looked for the statement that is always true and chose it; this question asks for the statement that is NOT always true, and an odd sum always comes from one even and one odd number.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "question": "Each pupil owns the pets listed and no others. Over the four pupils, which ONE statement is NOT always true? Given: A has a cat and a fish. Given: B has a cat. Given: C has a dog and a fish. Given: D has a fish.",
    "options": [
      {
        "text": "If a pupil has no dog, then the pupil has no fish",
        "correct": true,
        "feedback": "Correct. Pupil A has no dog and has a fish, so A meets the if part and breaks the then part; the statement is not always true."
      },
      {
        "text": "If a pupil has a cat, then the pupil has no dog",
        "correct": false,
        "feedback": "Chose If a pupil has a cat, then the pupil has no dog. Took pupil C, who has a dog, as a counterexample; C has no cat, so the if part fails, and the pupils with cats, A and B, have no dog.",
        "misconceptionId": "G8-OTHER:r3-B"
      },
      {
        "text": "If a pupil has no fish, then the pupil has a cat",
        "correct": false,
        "feedback": "Chose If a pupil has no fish, then the pupil has a cat. Looked for the statement that is always true and chose it; this question asks for the statement that is NOT always true, and the only pupil without a fish, B, has a cat.",
        "misconceptionId": "G8-WRONGQ:r3-C"
      },
      {
        "text": "If a pupil has a dog, then the pupil has a fish",
        "correct": false,
        "feedback": "Chose If a pupil has a dog, then the pupil has a fish. Tried pupil A, who has a cat and a fish and no dog, as a counterexample; A has no dog, so the if part fails, and the only dog owner, C, has a fish.",
        "misconceptionId": "G8-INCOMPLETE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding which statement is not always true.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:r3-B",
        "description": "Chose If a pupil has a cat, then the pupil has no dog",
        "rootCause": "Not Yet Grouped (Grade 8) — Took pupil C, who has a dog, as a counterexample; C has no cat, so the if part fails, and the pupils with cats, A and B, have no dog.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-WRONGQ:r3-C",
        "description": "Chose If a pupil has no fish, then the pupil has a cat",
        "rootCause": "Wrong Value Reported — Looked for the statement that is always true and chose it; this question asks for the statement that is NOT always true, and the only pupil without a fish, B, has a cat.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r3-D",
        "description": "Chose If a pupil has a dog, then the pupil has a fish",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tried pupil A, who has a cat and a fish and no dog, as a counterexample; A has no dog, so the if part fails, and the only dog owner, C, has a fish.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "question": "Five teams play each other once. A win scores three points, a draw one point to each team and a loss none. The five teams win \\(24\\) points altogether. How many of the games end in a draw?",
    "options": [
      {
        "text": "\\(3\\) games were drawn",
        "correct": false,
        "feedback": "Chose \\(3\\) games were drawn. Counted each drawn game as \\(1\\) point in all, so the \\(6\\) points missing from \\(30\\) were shared out as \\(2\\) for each drawn game, giving \\(3\\). A drawn game gives \\(2\\) points in all instead of \\(3\\), so each takes away only \\(1\\) point, and \\(6\\) games are drawn.",
        "misconceptionId": "G8-COUNT:r4-A"
      },
      {
        "text": "\\(6\\) games were drawn",
        "correct": true,
        "feedback": "Correct. All \\(10\\) games would give \\(10 × 3 = 30\\) points if each had a winner. A drawn game gives \\(2\\) points in all instead of \\(3\\), so it takes away \\(1\\) point, and \\(30 − 24\\), which is \\(6\\), missing points means \\(6\\) drawn games."
      },
      {
        "text": "\\(4\\) games were drawn",
        "correct": false,
        "feedback": "Chose \\(4\\) games were drawn. Worked out the \\(4\\) games that had a winner, \\(10 − 6\\), which is \\(4\\), and gave that as the answer. The question asks for the drawn games, and \\(6\\) games are drawn.",
        "misconceptionId": "G8-WRONGQ:r4-C"
      },
      {
        "text": "\\(8\\) games were drawn",
        "correct": false,
        "feedback": "Chose \\(8\\) games were drawn. Divided \\(24\\) by \\(3\\), which gave \\(8\\), and gave that as the number of drawn games. That \\(8\\) would be the number of wins if there were no draws, and each drawn game takes away \\(1\\) point, so the \\(6\\) missing points mean \\(6\\) drawn games.",
        "misconceptionId": "G8-OTHER:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for points in a round robin with drawn games.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:r4-A",
        "description": "Chose \\(3\\) games were drawn",
        "rootCause": "Counting Off-By-One — Counted each drawn game as \\(1\\) point in all, so the \\(6\\) points missing from \\(30\\) were shared out as \\(2\\) for each drawn game, giving \\(3\\).",
        "remediation": "A drawn game gives \\(2\\) points in all instead of \\(3\\), so each takes away only \\(1\\) point, and \\(6\\) games are drawn."
      },
      {
        "misconceptionId": "G8-WRONGQ:r4-C",
        "description": "Chose \\(4\\) games were drawn",
        "rootCause": "Wrong Value Reported — Worked out the \\(4\\) games that had a winner, \\(10 − 6\\), which is \\(4\\), and gave that as the answer.",
        "remediation": "The question asks for the drawn games, and \\(6\\) games are drawn."
      },
      {
        "misconceptionId": "G8-OTHER:r4-D",
        "description": "Chose \\(8\\) games were drawn",
        "rootCause": "Not Yet Grouped (Grade 8) — Divided \\(24\\) by \\(3\\), which gave \\(8\\), and gave that as the number of drawn games.",
        "remediation": "That \\(8\\) would be the number of wins if there were no draws, and each drawn game takes away \\(1\\) point, so the \\(6\\) missing points mean \\(6\\) drawn games."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "question": "The numbers listed are the 3rd, 4th, 5th and 6th terms of a pattern whose gaps rise by the same amount each time. What is the 10th term of the pattern? Terms: \\(19\\), \\(33\\), \\(51\\), \\(73\\)",
    "options": [
      {
        "text": "\\(185\\)",
        "correct": false,
        "feedback": "Chose \\(185\\). Started the new gaps by repeating the last gap, \\(22\\), so the gaps were \\(22\\), \\(26\\), \\(30\\) and \\(34\\) and \\(73 + 112\\), which is \\(185\\). The next gap after \\(22\\) is \\(26\\), so the gaps are \\(26\\), \\(30\\), \\(34\\) and \\(38\\) and the 10th term is \\(201\\).",
        "misconceptionId": "G8-REPEATRULE:r5-A"
      },
      {
        "text": "\\(243\\)",
        "correct": false,
        "feedback": "Chose \\(243\\). Added \\(5\\) gaps after the 6th term, \\(26\\), \\(30\\), \\(34\\), \\(38\\) and \\(42\\), so \\(73 + 170\\), which is \\(243\\), which is one gap too many. The 10th term is \\(4\\) terms after the 6th, so \\(4\\) gaps and \\(201\\).",
        "misconceptionId": "G8-RULE:r5-B"
      },
      {
        "text": "\\(289\\)",
        "correct": false,
        "feedback": "Chose \\(289\\). Treated \\(19\\) as the 1st term, so the 10th term was \\(9\\) steps after \\(19\\), which is really the 12th term, \\(289\\). The listed numbers start at the 3rd term, so the 10th term is \\(201\\).",
        "misconceptionId": "G8-STEPCOUNT:r5-C"
      },
      {
        "text": "\\(201\\)",
        "correct": true,
        "feedback": "Correct. The gaps are \\(14\\), \\(18\\), \\(22\\), so they rise by \\(4\\). The 6th term is \\(73\\), and the next four gaps are \\(26\\), \\(30\\), \\(34\\) and \\(38\\), so the terms go \\(99\\), \\(129\\), \\(163\\) and \\(201\\) (\\(163 + 38\\), which is \\(201\\))."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a term of a pattern with a constant second difference.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REPEATRULE:r5-A",
        "description": "Chose \\(185\\)",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Started the new gaps by repeating the last gap, \\(22\\), so the gaps were \\(22\\), \\(26\\), \\(30\\) and \\(34\\) and \\(73 + 112\\), which is \\(185\\).",
        "remediation": "The next gap after \\(22\\) is \\(26\\), so the gaps are \\(26\\), \\(30\\), \\(34\\) and \\(38\\) and the 10th term is \\(201\\)."
      },
      {
        "misconceptionId": "G8-RULE:r5-B",
        "description": "Chose \\(243\\)",
        "rootCause": "Sequence Rule Misread — Added \\(5\\) gaps after the 6th term, \\(26\\), \\(30\\), \\(34\\), \\(38\\) and \\(42\\), so \\(73 + 170\\), which is \\(243\\), which is one gap too many.",
        "remediation": "The 10th term is \\(4\\) terms after the 6th, so \\(4\\) gaps and \\(201\\)."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:r5-C",
        "description": "Chose \\(289\\)",
        "rootCause": "Counting Pattern Step Misapplied — Treated \\(19\\) as the 1st term, so the 10th term was \\(9\\) steps after \\(19\\), which is really the 12th term, \\(289\\).",
        "remediation": "The listed numbers start at the 3rd term, so the 10th term is \\(201\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "question": "Four players in a chess club league meet each other once. A win gives \\(2\\) league points, a draw \\(1\\) and a defeat \\(0\\). A player is certain to reach the semi-final if the player must have more points than at least two others. Which statement is true?",
    "options": [
      {
        "text": "No total is certain to reach the semi-final, because every player could finish level",
        "correct": false,
        "feedback": "Chose No total is certain to reach the semi-final, because every player could finish level. Used the case where every match is drawn, and every player has \\(3\\) points, to rule every total out. That case has no player on \\(5\\), and a player on \\(5\\) points has two wins and a draw, so the two players beaten are below.",
        "misconceptionId": "G8-CASEWORK:r6-A"
      },
      {
        "text": "A player with \\(5\\) points is certain to reach the semi-final, but a player with \\(4\\) points is not",
        "correct": true,
        "feedback": "Correct. Two wins and a defeat give \\(4\\) points, but three players can beat each other in a circle and all beat the fourth, so each of them finishes on \\(4\\) with only one player below. Two wins and a draw give \\(5\\): the two players beaten each lost a match, so each has at most \\(4\\), below \\(5\\). So \\(5\\) is certain and \\(4\\) is not."
      },
      {
        "text": "A player with \\(4\\) points is certain to reach the semi-final, because two wins are enough",
        "correct": false,
        "feedback": "Chose A player with \\(4\\) points is certain to reach the semi-final, because two wins are enough. Counted two wins as enough, \\(2 × 2 = 4\\). Players can tie on \\(4\\) points, and a tie is not more points, so a player on \\(4\\) can fail to have more points than two others.",
        "misconceptionId": "G8-COUNT:r6-C"
      },
      {
        "text": "A player with \\(3\\) points is certain to reach the semi-final, because a win over the weakest player is enough",
        "correct": false,
        "feedback": "Chose A player with \\(3\\) points is certain to reach the semi-final, because a win over the weakest player is enough. Counted a win over the weakest player as enough. That is one player below, and a player on \\(3\\) points can have at most one player below, so it is not certain.",
        "misconceptionId": "G8-PROBTOTAL:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a league table and the least total that makes a player certain of a place.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CASEWORK:r6-A",
        "description": "Chose No total is certain to reach the semi-final, because every player could finish level",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Used the case where every match is drawn, and every player has \\(3\\) points, to rule every total out.",
        "remediation": "That case has no player on \\(5\\), and a player on \\(5\\) points has two wins and a draw, so the two players beaten are below."
      },
      {
        "misconceptionId": "G8-COUNT:r6-C",
        "description": "Chose A player with \\(4\\) points is certain to reach the semi-final, because two wins are enough",
        "rootCause": "Counting Off-By-One — Counted two wins as enough, \\(2 × 2 = 4\\).",
        "remediation": "Players can tie on \\(4\\) points, and a tie is not more points, so a player on \\(4\\) can fail to have more points than two others."
      },
      {
        "misconceptionId": "G8-PROBTOTAL:r6-D",
        "description": "Chose A player with \\(3\\) points is certain to reach the semi-final, because a win over the weakest player is enough",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted a win over the weakest player as enough.",
        "remediation": "That is one player below, and a player on \\(3\\) points can have at most one player below, so it is not certain."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Statement puzzles",
    "question": "A group of four, A, B, C and D, are each a truth-teller or a liar. They each state how many of the group tell the truth. How many in the group are liars? Given: A says: Exactly \\(1\\) of us tells the truth. Given: B says: Exactly \\(2\\) of us tell the truth. Given: C says: At least \\(3\\) of us tell the truth. Given: D says: At most \\(2\\) of us tell the truth.",
    "options": [
      {
        "text": "Two",
        "correct": true,
        "feedback": "Correct. Tested each possible number of truth-tellers. With \\(1\\), A and D would both be true, which makes \\(2\\), a clash. With \\(3\\) or \\(4\\), C would be true and A, B and D false, which makes \\(1\\), a clash. With \\(2\\), B and D are true and A and C are false, which fits. So \\(2\\) are liars."
      },
      {
        "text": "One",
        "correct": false,
        "feedback": "Chose One. Saw that A's claim fails and stopped with A as the only liar. Then B, C and D would tell the truth, which makes \\(3\\) truth-tellers, and B's claim of exactly \\(2\\) would be false, a clash.",
        "misconceptionId": "G8-INCOMPLETE:r7-B"
      },
      {
        "text": "Three",
        "correct": false,
        "feedback": "Chose Three. Took the largest number in the claims, \\(3\\), as the number of liars. With \\(3\\) liars only \\(1\\) would tell the truth, and D's claim of at most \\(2\\) would then be true as well, a clash.",
        "misconceptionId": "G8-COUNTEREX:r7-C"
      },
      {
        "text": "Four",
        "correct": false,
        "feedback": "Chose Four. Gave the number of speakers instead of the number of liars. If all \\(4\\) lied, no one would tell the truth, and D's claim of at most \\(2\\) would be true, a clash.",
        "misconceptionId": "G8-WRONGOP:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting how many speakers must be liars.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r7-B",
        "description": "Chose One",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Saw that A's claim fails and stopped with A as the only liar.",
        "remediation": "Then B, C and D would tell the truth, which makes \\(3\\) truth-tellers, and B's claim of exactly \\(2\\) would be false, a clash."
      },
      {
        "misconceptionId": "G8-COUNTEREX:r7-C",
        "description": "Chose Three",
        "rootCause": "Claim Accepted Without Checking It — Took the largest number in the claims, \\(3\\), as the number of liars.",
        "remediation": "With \\(3\\) liars only \\(1\\) would tell the truth, and D's claim of at most \\(2\\) would then be true as well, a clash."
      },
      {
        "misconceptionId": "G8-WRONGOP:r7-D",
        "description": "Chose Four",
        "rootCause": "Wrong Operation Substituted — Gave the number of speakers instead of the number of liars.",
        "remediation": "If all \\(4\\) lied, no one would tell the truth, and D's claim of at most \\(2\\) would be true, a clash."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "question": "Five books A, B, C, D and E stand in places \\(1\\) to \\(5\\) from the left of a shelf, one book in each place. Which list shows exactly the places in which E could stand? Given: A is at one end of the shelf. Given: A is to the left of C. Given: C is to the left of B. Given: C is not next to E.",
    "options": [
      {
        "text": "2nd or 3rd",
        "correct": false,
        "feedback": "Chose 2nd or 3rd. Read \"C is not next to E\" as \"E is somewhere to the left of C\", which keeps E near the left. E can also stand to the right of C, just not next to it, so E can stand 4th or 5th.",
        "misconceptionId": "G8-CLUEREV:r8-A"
      },
      {
        "text": "2nd, 3rd or 4th",
        "correct": false,
        "feedback": "Chose 2nd, 3rd or 4th. Read \"C is not next to E\" as \"C is next to E\", which leaves only places beside C. The clue says E is not beside C, so E cannot be 3rd, and E can be 5th.",
        "misconceptionId": "G8-CLUEREV:r8-B"
      },
      {
        "text": "2nd, 4th or 5th",
        "correct": true,
        "feedback": "Correct. A is at an end and left of C, so A is 1st. C is left of B, so C is 2nd, 3rd or 4th. E is not 1st, because A is. E is not 3rd, because C would then be 2nd or 4th, next to E. So E is 2nd, 4th or 5th."
      },
      {
        "text": "1st, 2nd, 4th or 5th",
        "correct": false,
        "feedback": "Chose 1st, 2nd, 4th or 5th. Left out the clue that A is at one end, so E seemed free to stand 1st. A is at an end and is left of C, so A is 1st, and E cannot be 1st.",
        "misconceptionId": "G8-CLUEREV:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for which positions a person can hold.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CLUEREV:r8-A",
        "description": "Chose 2nd or 3rd",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read \"C is not next to E\" as \"E is somewhere to the left of C\", which keeps E near the left.",
        "remediation": "E can also stand to the right of C, just not next to it, so E can stand 4th or 5th."
      },
      {
        "misconceptionId": "G8-CLUEREV:r8-B",
        "description": "Chose 2nd, 3rd or 4th",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read \"C is not next to E\" as \"C is next to E\", which leaves only places beside C.",
        "remediation": "The clue says E is not beside C, so E cannot be 3rd, and E can be 5th."
      },
      {
        "misconceptionId": "G8-CLUEREV:r8-D",
        "description": "Chose 1st, 2nd, 4th or 5th",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Left out the clue that A is at one end, so E seemed free to stand 1st.",
        "remediation": "A is at an end and is left of C, so A is 1st, and E cannot be 1st."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "question": "A learner searches for the largest number under \\(500\\) that leaves remainder \\(1\\) when divided by \\(6\\) and remainder \\(3\\) when divided by \\(4\\). Which line contains the first mistake? Line \\(1\\): The number \\(7\\) fits both rules. Line \\(2\\): The numbers then go up by \\(6 × 4\\), which is \\(24\\), so they are \\(7\\), \\(31\\), \\(55\\) and so on. Line \\(3\\): The greatest multiple of \\(24\\) below \\(500\\) is \\(480\\). Line \\(4\\): So the greatest number is \\(480 + 7\\), which is \\(487\\).",
    "options": [
      {
        "text": "Line \\(1\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\). Tested \\(7\\) itself and it does leave remainder \\(1\\) on division by \\(6\\) and remainder \\(3\\) on division by \\(4\\), so Line \\(1\\) holds and cannot be the first mistake.",
        "misconceptionId": "G8-STEP:r9-A"
      },
      {
        "text": "Line \\(2\\)",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) is the first false line: the step between numbers that fit both rules is \\(12\\), the least number that \\(6\\) and \\(4\\) both divide, not \\(24\\). The number \\(19\\) fits too, so the numbers are \\(7\\), \\(19\\), \\(31\\) and the greatest below \\(500\\) is \\(492 + 7\\), which is \\(499\\)."
      },
      {
        "text": "Line \\(3\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\). Recomputed \\(24 × 20\\) and got \\(480\\), so Line \\(3\\) is right for a step of \\(24\\); any fault there was already made in Line \\(2\\), where the step is chosen.",
        "misconceptionId": "G8-STEPCOUNT:r9-C"
      },
      {
        "text": "Line \\(4\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\). Added \\(480\\) and \\(7\\) and got \\(487\\) as Line \\(4\\) says, so Line \\(4\\) is fine given Line \\(3\\); the fault lies back in Line \\(2\\), where the step of \\(24\\) skips numbers such as \\(19\\).",
        "misconceptionId": "G8-WORKBACK:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked argument about extremes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-STEP:r9-A",
        "description": "Chose Line \\(1\\)",
        "rootCause": "Error Location Misidentified — Tested \\(7\\) itself and it does leave remainder \\(1\\) on division by \\(6\\) and remainder \\(3\\) on division by \\(4\\), so Line \\(1\\) holds and cannot be the first mistake.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:r9-C",
        "description": "Chose Line \\(3\\)",
        "rootCause": "Counting Pattern Step Misapplied — Recomputed \\(24 × 20\\) and got \\(480\\), so Line \\(3\\) is right for a step of \\(24\\); any fault there was already made in Line \\(2\\), where the step is chosen.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G8-WORKBACK:r9-D",
        "description": "Chose Line \\(4\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Added \\(480\\) and \\(7\\) and got \\(487\\) as Line \\(4\\) says, so Line \\(4\\) is fine given Line \\(3\\); the fault lies back in Line \\(2\\), where the step of \\(24\\) skips numbers such as \\(19\\).",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C6",
    "clusterName": "Synthesis of deduction and patterns",
    "question": "Which line contains the first mistake? B always lies. The first term of a pattern is \\(7\\) or \\(12\\), and each term is \\(5\\) more than the one before. A says: The first term is \\(12\\). B says: A is telling the truth. Find the 4th term. Line \\(1\\): B always lies, so A is not telling the truth. Line \\(2\\): A is a liar, so A’s statement is true and the first term is \\(12\\). Line \\(3\\): The 4th term is \\(12 + 3 × 5 = 27\\). Line \\(4\\): Check: \\(27 − 12 = 15\\), which is \\(3 × 5\\).",
    "options": [
      {
        "text": "Line \\(4\\) (Check: \\(27 − 12 = 15\\), which is \\(3 × 5\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (Check: \\(27 − 12 = 15\\), which is \\(3 × 5\\)). Distrusted the check because it repeats the number \\(12\\). The check \\(27 − 12 = 15\\) and \\(15 = 3 × 5\\) are true, so it agrees with Line \\(3\\), and the wrong first term entered earlier, in Line \\(2\\).",
        "misconceptionId": "G8-ALWAYSTRUE:r10-A"
      },
      {
        "text": "Line \\(1\\) (B always lies, so A is not telling the truth)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (B always lies, so A is not telling the truth). Read B always lies as if it made A truthful. B’s words that A is telling the truth are false, so A is not telling the truth, and Line \\(1\\) says exactly that. Line \\(1\\) is right and the error comes in Line \\(2\\).",
        "misconceptionId": "G8-ATLEAST:r10-B"
      },
      {
        "text": "Line \\(2\\) (A is a liar, so A’s statement is true and the first term is \\(12\\))",
        "correct": true,
        "feedback": "Correct. A liar’s statement is false, so A’s claim that the first term is \\(12\\) is false and the first term is \\(7\\), giving \\(7 + 3 × 5 = 22\\). Line \\(2\\) takes the liar’s words as true. Line \\(1\\) is right, and Lines \\(3\\) and \\(4\\) follow from Line \\(2\\)."
      },
      {
        "text": "Line \\(3\\) (The 4th term is \\(12 + 3 × 5 = 27\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (The 4th term is \\(12 + 3 × 5 = 27\\)). Checked only the arithmetic of the line, \\(3 × 5 = 15\\) and \\(12 + 15 = 27\\), which is right for a first term of \\(12\\). The line starts from the wrong first term, which was chosen in Line \\(2\\), so the mistake is already there.",
        "misconceptionId": "G8-INCOMPLETE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a worked statement puzzle and pattern.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ALWAYSTRUE:r10-A",
        "description": "Chose Line \\(4\\) (Check: \\(27 − 12 = 15\\), which is \\(3 × 5\\))",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Distrusted the check because it repeats the number \\(12\\).",
        "remediation": "The check \\(27 − 12 = 15\\) and \\(15 = 3 × 5\\) are true, so it agrees with Line \\(3\\), and the wrong first term entered earlier, in Line \\(2\\)."
      },
      {
        "misconceptionId": "G8-ATLEAST:r10-B",
        "description": "Chose Line \\(1\\) (B always lies, so A is not telling the truth)",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Read B always lies as if it made A truthful.",
        "remediation": "B’s words that A is telling the truth are false, so A is not telling the truth, and Line \\(1\\) says exactly that. Line \\(1\\) is right and the error comes in Line \\(2\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r10-D",
        "description": "Chose Line \\(3\\) (The 4th term is \\(12 + 3 × 5 = 27\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Checked only the arithmetic of the line, \\(3 × 5 = 15\\) and \\(12 + 15 = 27\\), which is right for a first term of \\(12\\).",
        "remediation": "The line starts from the wrong first term, which was chosen in Line \\(2\\), so the mistake is already there."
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
  title: "Logic, Deduction and Patterns — Speed & Strategy",
  subtitle: "Grade 8 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 30-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every logic, deduction and patterns cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 30 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. Some questions involve finding the first mistake in a worked deduction and deciding which statement is always, or not always, true. The last 4 diagnostic questions are challenge questions (some involve deciding which statement is always, or not always, true) and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on. The timed block is a stretch: finishing every question in the time is not expected. A truth-teller always tells the truth and a liar always lies. \"Must be true\" means true in every case the facts allow, \"may be true\" means true in some cases and false in others, and \"cannot be true\" means false in every case. \"Exactly one\" means one and no more. For \"if P then Q\", the converse is \"if Q then P\" and the contrapositive is \"if not Q then not P\". A statement is \"always true\" for a group only if it holds for every member of the group and the group has members that meet its \"if\" part. A pattern rule is named in the question or fixed by at least four terms. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 1800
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
