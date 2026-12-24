// Algebraic Expressions and Equations — Grade 7, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch05-algebraic-expressions-equations-level-2.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch5AlgebraicExpressionsEquationsL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-5-algebraic-expressions-equations";
const CHAPTER_NAME = "Algebraic Expressions and Equations";
const LEVEL = 2;

const CLUSTER_NAMES = {
  "C1": "Letters, terms and substitution",
  "C2": "Words and expressions",
  "C3": "Collecting and simplifying",
  "C4": "Expanding and factorising",
  "C5": "Formulae",
  "C6": "Equations and inequalities"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Letters, terms and substitution",
    "question": "When \\(k = 6\\), the expression \\(8k − 3\\) equals ☐.",
    "options": [
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). Multiplied \\(8 × 6 = 48\\) and left out the \\(3\\); the value is \\(48 − 3 = 45\\).",
        "misconceptionId": "G7-INCOMPLETE:w1-A"
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). Added \\(8 + 6 − 3 = 11\\), reading \\(8k\\) as \\(8 + k\\); \\(8k\\) means \\(8 × k\\), so \\(8 × 6 = 48\\) and \\(48 − 3 = 45\\).",
        "misconceptionId": "G7-NOTATION:w1-B"
      },
      {
        "text": "\\(45\\)",
        "correct": true,
        "feedback": "Correct. \\(8k\\) means \\(8 × k\\), so \\(8 × 6 = 48\\); then \\(48 − 3 = 45\\)."
      },
      {
        "text": "\\(83\\)",
        "correct": false,
        "feedback": "Chose \\(83\\). Wrote \\(8\\) and \\(6\\) side by side as \\(86\\) and then subtracted \\(3\\) \\((86 − 3 = 83)\\); \\(8k\\) means \\(8 × k\\), so \\(8 × 6 = 48\\) and \\(48 − 3 = 45\\).",
        "misconceptionId": "G7-NOTATION:w1-D"
      }
    ],
    "retryHint": "Replace \\(k\\) by \\(6\\), multiply, then take away \\(3\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:w1-A",
        "description": "Chose \\(48\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(8 × 6 = 48\\) and left out the \\(3\\); the value is \\(48 − 3 = 45\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-NOTATION:w1-B",
        "description": "Chose \\(11\\)",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Added \\(8 + 6 − 3 = 11\\), reading \\(8k\\) as \\(8 + k\\); \\(8k\\) means \\(8 × k\\), so \\(8 × 6 = 48\\) and \\(48 − 3 = 45\\).",
        "remediation": "3n means 3 × n, n² means n × n and pq means p × q. Write the multiplication sign in before substituting."
      },
      {
        "misconceptionId": "G7-NOTATION:w1-D",
        "description": "Chose \\(83\\)",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Wrote \\(8\\) and \\(6\\) side by side as \\(86\\) and then subtracted \\(3\\) \\((86 − 3 = 83)\\); \\(8k\\) means \\(8 × k\\), so \\(8 × 6 = 48\\) and \\(48 − 3 = 45\\).",
        "remediation": "3n means 3 × n, n² means n × n and pq means p × q. Write the multiplication sign in before substituting."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Expanding and factorising",
    "question": "\\(20d^{2}\\) and \\(30d\\) have highest common factor ☐.",
    "options": [
      {
        "text": "\\(10d\\)",
        "correct": true,
        "feedback": "Correct. \\(20 = 10 × 2\\) and \\(30 = 10 × 3\\), so \\(10\\) is the highest number dividing both numbers; \\(20d^{2} ÷ 10d = 2d\\) and \\(30d ÷ 10d = 3\\), so \\(10d\\) divides both terms and nothing larger does."
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Took the highest common factor of the numbers (\\(10 × 2 = 20\\) and \\(10 × 3 = 30\\)) but left out the letter part; \\(20d^{2} ÷ 10d = 2d\\) and \\(30d ÷ 10d = 3\\), so \\(10d\\) divides both terms.",
        "misconceptionId": "G7-FACTORISE:w2-B"
      },
      {
        "text": "\\(5d\\)",
        "correct": false,
        "feedback": "Chose \\(5d\\). Took the common factor \\(5\\) (\\(20 ÷ 5 = 4\\) and \\(30 ÷ 5 = 6\\)) and stopped, but \\(10\\) also divides both (\\(20 ÷ 10 = 2\\) and \\(30 ÷ 10 = 3\\)), so the highest is \\(10d\\).",
        "misconceptionId": "G7-FACTORISE:w2-C"
      },
      {
        "text": "\\(60d^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(60d^{2}\\). Found the lowest common multiple (\\(2 × 30 = 60\\), with \\(d^{2}\\)) instead of the highest common factor; a factor must divide both terms, as \\(10d\\) does: \\(20d^{2} ÷ 10d = 2d\\) and \\(30d ÷ 10d = 3\\).",
        "misconceptionId": "G7-FACTORISE:w2-D"
      }
    ],
    "retryHint": "Find the highest number that divides \\(20\\) and \\(30\\), then check which power of the letter appears in both terms.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACTORISE:w2-B",
        "description": "Chose \\(10\\)",
        "rootCause": "Factorisation Not Finished — Took the highest common factor of the numbers (\\(10 × 2 = 20\\) and \\(10 × 3 = 30\\)) but left out the letter part; \\(20d^{2} ÷ 10d = 2d\\) and \\(30d ÷ 10d = 3\\), so \\(10d\\) divides both terms.",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      },
      {
        "misconceptionId": "G7-FACTORISE:w2-C",
        "description": "Chose \\(5d\\)",
        "rootCause": "Factorisation Not Finished — Took the common factor \\(5\\) (\\(20 ÷ 5 = 4\\) and \\(30 ÷ 5 = 6\\)) and stopped, but \\(10\\) also divides both (\\(20 ÷ 10 = 2\\) and \\(30 ÷ 10 = 3\\)), so the highest is \\(10d\\).",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      },
      {
        "misconceptionId": "G7-FACTORISE:w2-D",
        "description": "Chose \\(60d^{2}\\)",
        "rootCause": "Factorisation Not Finished — Found the lowest common multiple (\\(2 × 30 = 60\\), with \\(d^{2}\\)) instead of the highest common factor; a factor must divide both terms, as \\(10d\\) does: \\(20d^{2} ÷ 10d = 2d\\) and \\(30d ÷ 10d = 3\\).",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "question": "A packet holds \\(7\\) pencils. How many pencils are in \\(y\\) packets?",
    "options": [
      {
        "text": "\\(y − 7\\)",
        "correct": false,
        "feedback": "Chose \\(y − 7\\). Subtracted \\(7\\) from \\(y\\), as if pencils were taken out of the packets. With \\(y = 3\\) that gives \\(3 − 7 = −4\\), which cannot count pencils, while \\(3 × 7 = 21\\).",
        "misconceptionId": "G7-WORDEXPR:w3-A"
      },
      {
        "text": "\\(\\frac{y}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{y}{7}\\). Divided \\(y\\) by \\(7\\), sharing the packets out instead of counting pencils in all of them. With \\(y = 14\\) that gives \\(14 ÷ 7 = 2\\), but \\(14\\) packets hold \\(14 × 7 = 98\\).",
        "misconceptionId": "G7-WRONGOP:w3-B"
      },
      {
        "text": "\\(y + 7\\)",
        "correct": false,
        "feedback": "Chose \\(y + 7\\). Added \\(7\\) to \\(y\\), joining the pencils in a packet to the number of packets. With \\(y = 3\\) that gives \\(3 + 7 = 10\\), but \\(3\\) packets hold \\(7 + 7 + 7 = 21\\).",
        "misconceptionId": "G7-WORDEXPR:w3-C"
      },
      {
        "text": "\\(7y\\)",
        "correct": true,
        "feedback": "Correct. Each packet holds \\(7\\), so \\(y\\) packets hold \\(7 × y\\), written \\(7y\\). With \\(y = 3\\) that is \\(7 × 3 = 21\\)."
      }
    ],
    "retryHint": "Picture one packet, then two, then three, and watch how the pencil total grows each time before you write it with \\(y\\).",
    "backward": "Writing an expression from words, integer coefficients, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORDEXPR:w3-A",
        "description": "Chose \\(y − 7\\)",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Subtracted \\(7\\) from \\(y\\), as if pencils were taken out of the packets.",
        "remediation": "With \\(y = 3\\) that gives \\(3 − 7 = −4\\), which cannot count pencils, while \\(3 × 7 = 21\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:w3-B",
        "description": "Chose \\(\\frac{y}{7}\\)",
        "rootCause": "Wrong Operation Substituted — Divided \\(y\\) by \\(7\\), sharing the packets out instead of counting pencils in all of them.",
        "remediation": "With \\(y = 14\\) that gives \\(14 ÷ 7 = 2\\), but \\(14\\) packets hold \\(14 × 7 = 98\\)."
      },
      {
        "misconceptionId": "G7-WORDEXPR:w3-C",
        "description": "Chose \\(y + 7\\)",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Added \\(7\\) to \\(y\\), joining the pencils in a packet to the number of packets.",
        "remediation": "With \\(y = 3\\) that gives \\(3 + 7 = 10\\), but \\(3\\) packets hold \\(7 + 7 + 7 = 21\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Formulae",
    "question": "\\(q = 12n + 30\\) is a cost. Which rule matches?",
    "options": [
      {
        "text": "₹ \\(30\\) per kg plus ₹ \\(12\\) delivery",
        "correct": false,
        "feedback": "Chose ₹ \\(30\\) per kg plus ₹ \\(12\\) delivery. Swapped the two amounts, so each kg costs ₹ \\(30\\); but in \\(12n + 30\\) the number beside \\(n\\) is the rate, which is ₹ \\(12\\).",
        "misconceptionId": "G7-SWAP:w4-A"
      },
      {
        "text": "₹ \\(12\\) per kg plus ₹ \\(30\\) delivery",
        "correct": true,
        "feedback": "Correct. \\(12n\\) is ₹ \\(12\\) for each kg, and the \\(30\\) on its own is a fixed ₹ \\(30\\) paid once."
      },
      {
        "text": "₹ \\(42\\) per kg",
        "correct": false,
        "feedback": "Chose ₹ \\(42\\) per kg. Added the \\(12\\) and the \\(30\\) \\((12 + 30 = 42)\\) and charged that for every kg, but the \\(30\\) has no \\(n\\) beside it, so it is paid once.",
        "misconceptionId": "G7-OTHER:w4-C"
      },
      {
        "text": "₹ \\(12\\) per kg less ₹ \\(30\\) off",
        "correct": false,
        "feedback": "Chose ₹ \\(12\\) per kg less ₹ \\(30\\) off. Read the plus sign as a minus, taking ₹ \\(30\\) off; a plus sign means the ₹ \\(30\\) is added once.",
        "misconceptionId": "G7-WORDEXPR:w4-D"
      }
    ],
    "retryHint": "Find the number written beside \\(n\\), then the number added on its own.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SWAP:w4-A",
        "description": "Chose ₹ \\(30\\) per kg plus ₹ \\(12\\) delivery",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two amounts, so each kg costs ₹ \\(30\\); but in \\(12n + 30\\) the number beside \\(n\\) is the rate, which is ₹ \\(12\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G7-OTHER:w4-C",
        "description": "Chose ₹ \\(42\\) per kg",
        "rootCause": "Not Yet Grouped (Grade 7) — Added the \\(12\\) and the \\(30\\) \\((12 + 30 = 42)\\) and charged that for every kg, but the \\(30\\) has no \\(n\\) beside it, so it is paid once.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-WORDEXPR:w4-D",
        "description": "Chose ₹ \\(12\\) per kg less ₹ \\(30\\) off",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Read the plus sign as a minus, taking ₹ \\(30\\) off; a plus sign means the ₹ \\(30\\) is added once.",
        "remediation": "\"5 less than 3v\" starts from 3v: 3v − 5. \"More\" adds, \"less\" subtracts, \"double\" and \"twice\" multiply by 2, \"a third of\" divides by 3."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "question": "Simplify \\((4p + 3q) + (2p + 6q)\\).",
    "options": [
      {
        "text": "\\(15pq\\)",
        "correct": false,
        "feedback": "Chose \\(15pq\\). Added every coefficient \\((4 + 3 + 2 + 6 = 15)\\) and joined the two letters into one term. Terms with different letters are unlike and stay apart: \\(6p + 9q\\).",
        "misconceptionId": "G7-DEGREE:w5-A"
      },
      {
        "text": "\\(8p^{2} + 18q^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(8p^{2} + 18q^{2}\\). Multiplied \\(4p\\) by \\(2p\\) and \\(3q\\) by \\(6q\\) (\\(4 × 2 = 8\\) and \\(3 × 6 = 18\\)) instead of adding. The brackets are added, so \\(4p + 2p = 6p\\) and \\(3q + 6q = 9q\\).",
        "misconceptionId": "G7-OPSWAP:w5-B"
      },
      {
        "text": "\\(6p + 3q\\)",
        "correct": false,
        "feedback": "Chose \\(6p + 3q\\). Subtracted the coefficients of the second letter \\((6 − 3 = 3)\\) instead of adding them. Adding \\(3q + 6q\\) gives \\(3 + 6 = 9\\), so \\(6p + 9q\\).",
        "misconceptionId": "G7-OPSWAP:w5-C"
      },
      {
        "text": "\\(6p + 9q\\)",
        "correct": true,
        "feedback": "Correct. Collect each letter on its own: \\(4p + 2p = 6p\\) and \\(3q + 6q = 9q\\), so \\(6p + 9q\\)."
      }
    ],
    "retryHint": "Mark the terms that share a letter in the same way, then deal with each group on its own.",
    "backward": "Collecting like terms, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DEGREE:w5-A",
        "description": "Chose \\(15pq\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Added every coefficient \\((4 + 3 + 2 + 6 = 15)\\) and joined the two letters into one term.",
        "remediation": "Terms with different letters are unlike and stay apart: \\(6p + 9q\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:w5-B",
        "description": "Chose \\(8p^{2} + 18q^{2}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(4p\\) by \\(2p\\) and \\(3q\\) by \\(6q\\) (\\(4 × 2 = 8\\) and \\(3 × 6 = 18\\)) instead of adding.",
        "remediation": "The brackets are added, so \\(4p + 2p = 6p\\) and \\(3q + 6q = 9q\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:w5-C",
        "description": "Chose \\(6p + 3q\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the coefficients of the second letter \\((6 − 3 = 3)\\) instead of adding them.",
        "remediation": "Adding \\(3q + 6q\\) gives \\(3 + 6 = 9\\), so \\(6p + 9q\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "question": "Solve \\(2 = \\frac{n}{3}\\).",
    "options": [
      {
        "text": "\\(−1\\)",
        "correct": false,
        "feedback": "Chose \\(−1\\). Subtracted \\(3\\) from \\(2\\), \\(2 − 3 = −1\\), as if the \\(3\\) had been added; division is undone by multiplication, \\(2 × 3 = 6\\).",
        "misconceptionId": "G7-REARRANGE:w6-A"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Added \\(3\\) to \\(2\\), \\(2 + 3 = 5\\), as if the \\(3\\) had been taken away; \\(\\frac{n}{3}\\) means dividing by \\(3\\), so undo it by multiplying, \\(2 × 3 = 6\\).",
        "misconceptionId": "G7-REARRANGE:w6-B"
      },
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{n}{3} = 2\\) means a number split into \\(3\\) parts of size \\(2\\), so multiply both sides by \\(3\\): \\(n = 2 × 3 = 6\\)."
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Took the \\(3\\) in \\(\\frac{n}{3}\\) as the answer, ignoring the \\(2\\); \\(\\frac{n}{3} = 2\\) means \\(n ÷ 3 = 2\\), so \\(n = 2 × 3 = 6\\).",
        "misconceptionId": "G7-INCOMPLETE:w6-D"
      }
    ],
    "retryHint": "Try your value in \\(\\frac{n}{3}\\) and see whether it gives \\(2\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REARRANGE:w6-A",
        "description": "Chose \\(−1\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Subtracted \\(3\\) from \\(2\\), \\(2 − 3 = −1\\), as if the \\(3\\) had been added; division is undone by multiplication, \\(2 × 3 = 6\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-REARRANGE:w6-B",
        "description": "Chose \\(5\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added \\(3\\) to \\(2\\), \\(2 + 3 = 5\\), as if the \\(3\\) had been taken away; \\(\\frac{n}{3}\\) means dividing by \\(3\\), so undo it by multiplying, \\(2 × 3 = 6\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w6-D",
        "description": "Chose \\(3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the \\(3\\) in \\(\\frac{n}{3}\\) as the answer, ignoring the \\(2\\); \\(\\frac{n}{3} = 2\\) means \\(n ÷ 3 = 2\\), so \\(n = 2 × 3 = 6\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "question": "A rope is \\(r\\) metres long. What does \\(r − 5\\) tell us?",
    "options": [
      {
        "text": "The length left after \\(5\\) metres are cut off",
        "correct": true,
        "feedback": "Correct. The \\(5\\) metres are taken away from the \\(r\\) metres, so \\(r − 5\\) is the length left after \\(5\\) metres are cut off. With \\(r = 12\\) that is \\(12 − 5 = 7\\)."
      },
      {
        "text": "The length still needed to reach \\(5\\) metres",
        "correct": false,
        "feedback": "Chose The length still needed to reach \\(5\\) metres. Took \\(5\\) as a target and found the gap, \\(5 − r\\). With \\(r = 12\\) that gives \\(5 − 12 = −7\\), but \\(r − 5\\) starts from the rope and gives \\(12 − 5 = 7\\).",
        "misconceptionId": "G7-WORDEXPR:w7-B"
      },
      {
        "text": "The length after \\(5\\) metres are added",
        "correct": false,
        "feedback": "Chose The length after \\(5\\) metres are added. Read the minus sign as adding on, which would be \\(r + 5\\). With \\(r = 12\\) that gives \\(12 + 5 = 17\\), but \\(r − 5\\) gives \\(12 − 5 = 7\\).",
        "misconceptionId": "G7-WORDEXPR:w7-C"
      },
      {
        "text": "\\(5\\) times the length of the rope",
        "correct": false,
        "feedback": "Chose \\(5\\) times the length of the rope. Joined \\(5\\) and \\(r\\) as a product, \\(5r\\), instead of a difference. With \\(r = 12\\) that is \\(5 × 12 = 60\\), but \\(r − 5\\) is \\(12 − 5 = 7\\).",
        "misconceptionId": "G7-WRONGOP:w7-D"
      }
    ],
    "retryHint": "Say aloud what the minus sign does to the rope's length, then pick the sentence that does exactly that.",
    "backward": "Writing an expression from words, integer coefficients, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORDEXPR:w7-B",
        "description": "Chose The length still needed to reach \\(5\\) metres",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Took \\(5\\) as a target and found the gap, \\(5 − r\\).",
        "remediation": "With \\(r = 12\\) that gives \\(5 − 12 = −7\\), but \\(r − 5\\) starts from the rope and gives \\(12 − 5 = 7\\)."
      },
      {
        "misconceptionId": "G7-WORDEXPR:w7-C",
        "description": "Chose The length after \\(5\\) metres are added",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Read the minus sign as adding on, which would be \\(r + 5\\).",
        "remediation": "With \\(r = 12\\) that gives \\(12 + 5 = 17\\), but \\(r − 5\\) gives \\(12 − 5 = 7\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:w7-D",
        "description": "Chose \\(5\\) times the length of the rope",
        "rootCause": "Wrong Operation Substituted — Joined \\(5\\) and \\(r\\) as a product, \\(5r\\), instead of a difference.",
        "remediation": "With \\(r = 12\\) that is \\(5 × 12 = 60\\), but \\(r − 5\\) is \\(12 − 5 = 7\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Formulae",
    "question": "\\(y = \\frac{k}{5}\\). Which rearrangement is correct?",
    "options": [
      {
        "text": "\\(k = \\frac{y}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(k = \\frac{y}{5}\\). Divided \\(y\\) by \\(5\\) a second time, but \\(\\frac{k}{5}\\) already divides by \\(5\\); with \\(k = 15\\), \\(y = 15 ÷ 5 = 3\\), and \\(3 ÷ 5 = \\frac{3}{5}\\), not \\(15\\).",
        "misconceptionId": "G7-WRONGOP:w8-A"
      },
      {
        "text": "\\(k = 5y\\)",
        "correct": true,
        "feedback": "Correct. \\(y = \\frac{k}{5}\\) means \\(k\\) is divided by \\(5\\), so multiply both sides by \\(5\\): \\(k = 5y\\). Check: \\(y = 3\\) gives \\(k = 5 × 3 = 15\\)."
      },
      {
        "text": "\\(k = y − 5\\)",
        "correct": false,
        "feedback": "Chose \\(k = y − 5\\). Subtracted \\(5\\) from \\(y\\) as if \\(\\frac{k}{5}\\) meant \\(k − 5\\); with \\(k = 15\\), \\(y = 15 ÷ 5 = 3\\), and \\(3 − 5 = −2\\), not \\(15\\).",
        "misconceptionId": "G7-NOTATION:w8-C"
      },
      {
        "text": "\\(k = \\frac{5}{y}\\)",
        "correct": false,
        "feedback": "Chose \\(k = \\frac{5}{y}\\). Divided \\(5\\) by \\(y\\), the wrong way round; with \\(k = 15\\), \\(y = 15 ÷ 5 = 3\\), and \\(5 ÷ 3 = \\frac{5}{3}\\), not \\(15\\).",
        "misconceptionId": "G7-PERIMEXPR:w8-D"
      }
    ],
    "retryHint": "Ask which operation undoes dividing by \\(5\\), then do it to both sides.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:w8-A",
        "description": "Chose \\(k = \\frac{y}{5}\\)",
        "rootCause": "Wrong Operation Substituted — Divided \\(y\\) by \\(5\\) a second time, but \\(\\frac{k}{5}\\) already divides by \\(5\\); with \\(k = 15\\), \\(y = 15 ÷ 5 = 3\\), and \\(3 ÷ 5 = \\frac{3}{5}\\), not \\(15\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-NOTATION:w8-C",
        "description": "Chose \\(k = y − 5\\)",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Subtracted \\(5\\) from \\(y\\) as if \\(\\frac{k}{5}\\) meant \\(k − 5\\); with \\(k = 15\\), \\(y = 15 ÷ 5 = 3\\), and \\(3 − 5 = −2\\), not \\(15\\).",
        "remediation": "3n means 3 × n, n² means n × n and pq means p × q. Write the multiplication sign in before substituting."
      },
      {
        "misconceptionId": "G7-PERIMEXPR:w8-D",
        "description": "Chose \\(k = \\frac{5}{y}\\)",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Divided \\(5\\) by \\(y\\), the wrong way round; with \\(k = 15\\), \\(y = 15 ÷ 5 = 3\\), and \\(5 ÷ 3 = \\frac{5}{3}\\), not \\(15\\).",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Letters, terms and substitution",
    "question": "In \\(v = 38 + 15q\\), which can change value?",
    "options": [
      {
        "text": "\\(q\\) only",
        "correct": false,
        "feedback": "Chose \\(q\\) only. Treated the letter on the right as the only changing quantity, but \\(v\\) changes too: \\(q = 1\\) gives \\(v = 38 + 15 = 53\\) and \\(q = 2\\) gives \\(v = 38 + 30 = 68\\).",
        "misconceptionId": "G7-INCOMPLETE:d1-A"
      },
      {
        "text": "\\(38\\) and \\(15\\)",
        "correct": false,
        "feedback": "Chose \\(38\\) and \\(15\\). Took the printed numbers for the quantities that change; \\(38\\) and \\(15\\) stay the same for every \\(q\\), so they are constants.",
        "misconceptionId": "G7-LIKETERMS:d1-B"
      },
      {
        "text": "\\(v\\) and \\(q\\)",
        "correct": true,
        "feedback": "Correct. \\(q\\) can be any number and \\(v\\) follows it: \\(q = 1\\) gives \\(v = 38 + 15 = 53\\) and \\(q = 2\\) gives \\(v = 38 + 30 = 68\\); \\(38\\) and \\(15\\) never change."
      },
      {
        "text": "\\(v\\) only",
        "correct": false,
        "feedback": "Chose \\(v\\) only. Took the letter on the left as the only changing quantity and treated \\(q\\) as fixed; but \\(q\\) can be any number, such as \\(1\\) or \\(2\\).",
        "misconceptionId": "G7-INCOMPLETE:d1-D"
      }
    ],
    "backward": "No Stage 7 source covers which letters change in a formula; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d1-A",
        "description": "Chose \\(q\\) only",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Treated the letter on the right as the only changing quantity, but \\(v\\) changes too: \\(q = 1\\) gives \\(v = 38 + 15 = 53\\) and \\(q = 2\\) gives \\(v = 38 + 30 = 68\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-LIKETERMS:d1-B",
        "description": "Chose \\(38\\) and \\(15\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Took the printed numbers for the quantities that change; \\(38\\) and \\(15\\) stay the same for every \\(q\\), so they are constants.",
        "remediation": "Only like terms combine: same letters to the same powers. 4k + 9 stays as it is; a lone k counts as 1k."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d1-D",
        "description": "Chose \\(v\\) only",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the letter on the left as the only changing quantity and treated \\(q\\) as fixed; but \\(q\\) can be any number, such as \\(1\\) or \\(2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Expanding and factorising",
    "question": "Factorise fully \\(20x^{2} + 30x\\).",
    "options": [
      {
        "text": "\\(10(2x^{2} + 3x)\\)",
        "correct": false,
        "feedback": "Chose \\(10(2x^{2} + 3x)\\). Took out the number \\(10\\) (\\(20 ÷ 10 = 2\\) and \\(30 ÷ 10 = 3\\)) but left the letter part, though \\(20x^{2} ÷ 10x = 2x\\) and \\(30x ÷ 10x = 3\\) are whole; the full factor is \\(10x\\), giving \\(10x(2x + 3)\\).",
        "misconceptionId": "G7-LIKETERMS:d2-A"
      },
      {
        "text": "\\(10x(2x + 3)\\)",
        "correct": true,
        "feedback": "Correct. The highest common factor of \\(20\\) and \\(30\\) is \\(10\\), and the letter part is shared, so the factor is \\(10x\\); \\(20x^{2} ÷ 10x = 2x\\) and \\(30x ÷ 10x = 3\\), so \\(10x(2x + 3)\\)."
      },
      {
        "text": "\\(5x(4x + 6)\\)",
        "correct": false,
        "feedback": "Chose \\(5x(4x + 6)\\). Took out \\(5x\\), a common factor but not the highest (\\(20x^{2} ÷ 5x = 4x\\) and \\(30x ÷ 5x = 6\\)), so \\(4x + 6\\) still has the factor \\(2\\); the highest is \\(10x\\).",
        "misconceptionId": "G7-FACTORISE:d2-C"
      },
      {
        "text": "\\(10x(2x + 30)\\)",
        "correct": false,
        "feedback": "Chose \\(10x(2x + 30)\\). Divided only the first term by \\(10x\\) \\((20x^{2} ÷ 10x = 2x)\\) and copied the \\(30\\) unchanged; the second term needs dividing too: \\(30x ÷ 10x = 3\\).",
        "misconceptionId": "G7-PARTIAL:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers factorising by the highest common factor; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LIKETERMS:d2-A",
        "description": "Chose \\(10(2x^{2} + 3x)\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Took out the number \\(10\\) (\\(20 ÷ 10 = 2\\) and \\(30 ÷ 10 = 3\\)) but left the letter part, though \\(20x^{2} ÷ 10x = 2x\\) and \\(30x ÷ 10x = 3\\) are whole; the full factor is \\(10x\\), giving \\(10x(2x + 3)\\).",
        "remediation": "Only like terms combine: same letters to the same powers. 4k + 9 stays as it is; a lone k counts as 1k."
      },
      {
        "misconceptionId": "G7-FACTORISE:d2-C",
        "description": "Chose \\(5x(4x + 6)\\)",
        "rootCause": "Factorisation Not Finished — Took out \\(5x\\), a common factor but not the highest (\\(20x^{2} ÷ 5x = 4x\\) and \\(30x ÷ 5x = 6\\)), so \\(4x + 6\\) still has the factor \\(2\\); the highest is \\(10x\\).",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      },
      {
        "misconceptionId": "G7-PARTIAL:d2-D",
        "description": "Chose \\(10x(2x + 30)\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Divided only the first term by \\(10x\\) \\((20x^{2} ÷ 10x = 2x)\\) and copied the \\(30\\) unchanged; the second term needs dividing too: \\(30x ÷ 10x = 3\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "question": "Write a third of a number \\(q\\), plus \\(4\\).",
    "options": [
      {
        "text": "\\(3q + 4\\)",
        "correct": false,
        "feedback": "Chose \\(3q + 4\\). Wrote \\(3q\\) for a third of \\(q\\), multiplying by \\(3\\) instead of dividing by \\(3\\). With \\(q = 6\\), a third of \\(q\\) is \\(6 ÷ 3 = 2\\), but \\(3q\\) is \\(3 × 6 = 18\\).",
        "misconceptionId": "G7-OPSWAP:d3-A"
      },
      {
        "text": "\\(\\frac{(q + 4)}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(q + 4)}{3}\\). Added \\(4\\) to \\(q\\) first and then took a third of the total, so the \\(4\\) was divided too. With \\(q = 6\\) the wanted value is \\(6 ÷ 3 + 4 = 6\\), while the third goes to \\(q\\) alone.",
        "misconceptionId": "G7-SOLVEORDER:d3-B"
      },
      {
        "text": "\\(q + \\frac{4}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(q + \\frac{4}{3}\\). Took a third of the \\(4\\) instead of a third of \\(q\\), so \\(q\\) was never divided. With \\(q = 6\\) a third of \\(q\\) is \\(6 ÷ 3 = 2\\), and then \\(4\\) is added to give \\(6\\).",
        "misconceptionId": "G7-SOLVEEND:d3-C"
      },
      {
        "text": "\\(\\frac{q}{3} + 4\\)",
        "correct": true,
        "feedback": "Correct. A third of \\(q\\) is \\(\\frac{q}{3}\\), and plus \\(4\\) adds \\(4\\) after it: \\(\\frac{q}{3} + 4\\). With \\(q = 6\\) that is \\(6 ÷ 3 + 4 = 6\\)."
      }
    ],
    "backward": "No Stage 7 source covers a fractional coefficient written from words; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d3-A",
        "description": "Chose \\(3q + 4\\)",
        "rootCause": "Wrong Operation Substituted — Wrote \\(3q\\) for a third of \\(q\\), multiplying by \\(3\\) instead of dividing by \\(3\\).",
        "remediation": "With \\(q = 6\\), a third of \\(q\\) is \\(6 ÷ 3 = 2\\), but \\(3q\\) is \\(3 × 6 = 18\\)."
      },
      {
        "misconceptionId": "G7-SOLVEORDER:d3-B",
        "description": "Chose \\(\\frac{(q + 4)}{3}\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Added \\(4\\) to \\(q\\) first and then took a third of the total, so the \\(4\\) was divided too.",
        "remediation": "With \\(q = 6\\) the wanted value is \\(6 ÷ 3 + 4 = 6\\), while the third goes to \\(q\\) alone."
      },
      {
        "misconceptionId": "G7-SOLVEEND:d3-C",
        "description": "Chose \\(q + \\frac{4}{3}\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Took a third of the \\(4\\) instead of a third of \\(q\\), so \\(q\\) was never divided.",
        "remediation": "With \\(q = 6\\) a third of \\(q\\) is \\(6 ÷ 3 = 2\\), and then \\(4\\) is added to give \\(6\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Formulae",
    "question": "Which value does \\(v = 4(k + 60)\\) give when \\(k = 20\\)?",
    "options": [
      {
        "text": "\\(320\\)",
        "correct": true,
        "feedback": "Correct. Work out the bracket first: \\(20 + 60 = 80\\), then multiply by \\(4\\): \\(4 × 80 = 320\\)."
      },
      {
        "text": "\\(140\\)",
        "correct": false,
        "feedback": "Chose \\(140\\). Multiplied only the first term by \\(4\\) \\((4 × 20 = 80)\\) and then added \\(60\\) \\((80 + 60 = 140)\\), but \\(4\\) multiplies the whole bracket.",
        "misconceptionId": "G7-PARTIAL:d4-B"
      },
      {
        "text": "\\(80\\)",
        "correct": false,
        "feedback": "Chose \\(80\\). Added \\(20\\) and \\(60\\) \\((20 + 60 = 80)\\) and left out the \\(4\\) outside the bracket; the \\(4\\) then multiplies the \\(80\\): \\(4 × 80 = 320\\).",
        "misconceptionId": "G7-INCOMPLETE:d4-C"
      },
      {
        "text": "\\(260\\)",
        "correct": false,
        "feedback": "Chose \\(260\\). Multiplied only the \\(60\\) by \\(4\\) \\((4 × 60 = 240)\\) and added \\(20\\) \\((240 + 20 = 260)\\), but \\(4\\) also multiplies the \\(20\\).",
        "misconceptionId": "G7-INCOMPLETE:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers substituting into a formula with a bracket; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARTIAL:d4-B",
        "description": "Chose \\(140\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied only the first term by \\(4\\) \\((4 × 20 = 80)\\) and then added \\(60\\) \\((80 + 60 = 140)\\), but \\(4\\) multiplies the whole bracket.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d4-C",
        "description": "Chose \\(80\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(20\\) and \\(60\\) \\((20 + 60 = 80)\\) and left out the \\(4\\) outside the bracket; the \\(4\\) then multiplies the \\(80\\): \\(4 × 80 = 320\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d4-D",
        "description": "Chose \\(260\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(60\\) by \\(4\\) \\((4 × 60 = 240)\\) and added \\(20\\) \\((240 + 20 = 260)\\), but \\(4\\) also multiplies the \\(20\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "question": "Simplify \\((7k + 2) + (k − 9)\\).",
    "options": [
      {
        "text": "\\(7k − 7\\)",
        "correct": false,
        "feedback": "Chose \\(7k − 7\\). Kept \\(7k\\) and treated the lone term \\(k\\) as nothing, as if it had no coefficient. It counts as \\(1k\\), so \\(7 + 1 = 8\\), and \\(2 − 9 = −7\\), giving \\(8k − 7\\).",
        "misconceptionId": "G7-LIKETERMS:d5-A"
      },
      {
        "text": "\\(8k − 11\\)",
        "correct": false,
        "feedback": "Chose \\(8k − 11\\). Added \\(2\\) and \\(9\\) \\((2 + 9 = 11)\\) and kept the minus sign, instead of working out \\(2 − 9\\). The numbers combine to \\(2 − 9 = −7\\), so \\(8k − 7\\).",
        "misconceptionId": "G7-SIGN:d5-B"
      },
      {
        "text": "\\(8k − 7\\)",
        "correct": true,
        "feedback": "Correct. Letters: \\(7k + k = 8k\\), since the term \\(k\\) is \\(1k\\). Numbers: \\(2 − 9 = −7\\). So \\((7k + 2) + (k − 9) = 8k − 7\\)."
      },
      {
        "text": "\\(6k − 7\\)",
        "correct": false,
        "feedback": "Chose \\(6k − 7\\). Subtracted the lone term \\(k\\) \\((7 − 1 = 6)\\), reading the plus before \\(k\\) as a minus. The brackets are added, so \\(7 + 1 = 8\\) and the answer is \\(8k − 7\\).",
        "misconceptionId": "G7-LIKETERMS:d5-D"
      }
    ],
    "backward": "Collecting like terms, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LIKETERMS:d5-A",
        "description": "Chose \\(7k − 7\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Kept \\(7k\\) and treated the lone term \\(k\\) as nothing, as if it had no coefficient.",
        "remediation": "It counts as \\(1k\\), so \\(7 + 1 = 8\\), and \\(2 − 9 = −7\\), giving \\(8k − 7\\)."
      },
      {
        "misconceptionId": "G7-SIGN:d5-B",
        "description": "Chose \\(8k − 11\\)",
        "rootCause": "Sign Error (Negative Numbers) — Added \\(2\\) and \\(9\\) \\((2 + 9 = 11)\\) and kept the minus sign, instead of working out \\(2 − 9\\).",
        "remediation": "The numbers combine to \\(2 − 9 = −7\\), so \\(8k − 7\\)."
      },
      {
        "misconceptionId": "G7-LIKETERMS:d5-D",
        "description": "Chose \\(6k − 7\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Subtracted the lone term \\(k\\) \\((7 − 1 = 6)\\), reading the plus before \\(k\\) as a minus.",
        "remediation": "The brackets are added, so \\(7 + 1 = 8\\) and the answer is \\(8k − 7\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "question": "Solve \\(3x + 9 = −6\\).",
    "options": [
      {
        "text": "\\(−11\\)",
        "correct": false,
        "feedback": "Chose \\(−11\\). Divided \\(−6\\) by \\(3\\) first, \\(−6 ÷ 3 = −2\\), and took \\(9\\) away afterwards, \\(−2 − 9 = −11\\); the \\(9\\) sits on the same side as \\(3x\\), so subtract it before dividing, \\(−6 − 9 = −15\\) and \\(−15 ÷ 3 = −5\\).",
        "misconceptionId": "G7-REARRANGE:d6-A"
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). Added \\(9\\) to \\(−6\\); \\(−6 + 9 = 3\\), instead of taking it away, then divided, \\(3 ÷ 3 = 1\\); the added \\(9\\) comes off, \\(−6 − 9 = −15\\), and \\(−15 ÷ 3 = −5\\).",
        "misconceptionId": "G7-OPSWAP:d6-B"
      },
      {
        "text": "\\(−15\\)",
        "correct": false,
        "feedback": "Chose \\(−15\\). Subtracted \\(9\\) from \\(−6\\); \\(−6 − 9 = −15\\), and stopped with \\(3x = −15\\); \\(3x\\) is a product, so divide by \\(3\\); \\(−15 ÷ 3 = −5\\).",
        "misconceptionId": "G7-SOLVEORDER:d6-C"
      },
      {
        "text": "\\(−5\\)",
        "correct": true,
        "feedback": "Correct. Subtract \\(9\\): \\(3x = −6 − 9 = −15\\), then divide by \\(3\\): \\(x = −15 ÷ 3 = −5\\)."
      }
    ],
    "backward": "Solving an equation with whole-number coefficients and the unknown on one side, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REARRANGE:d6-A",
        "description": "Chose \\(−11\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Divided \\(−6\\) by \\(3\\) first, \\(−6 ÷ 3 = −2\\), and took \\(9\\) away afterwards, \\(−2 − 9 = −11\\); the \\(9\\) sits on the same side as \\(3x\\), so subtract it before dividing, \\(−6 − 9 = −15\\) and \\(−15 ÷ 3 = −5\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-OPSWAP:d6-B",
        "description": "Chose \\(1\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(9\\) to \\(−6\\); \\(−6 + 9 = 3\\), instead of taking it away, then divided, \\(3 ÷ 3 = 1\\); the added \\(9\\) comes off, \\(−6 − 9 = −15\\), and \\(−15 ÷ 3 = −5\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SOLVEORDER:d6-C",
        "description": "Chose \\(−15\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Subtracted \\(9\\) from \\(−6\\); \\(−6 − 9 = −15\\), and stopped with \\(3x = −15\\); \\(3x\\) is a product, so divide by \\(3\\); \\(−15 ÷ 3 = −5\\).",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Letters, terms and substitution",
    "question": "Which of these pairs are like terms?",
    "options": [
      {
        "text": "\\(6xy\\) and \\(9yx\\)",
        "correct": true,
        "feedback": "Correct. \\(yx\\) is the same as \\(xy\\), so \\(6xy\\) and \\(9yx\\) have the same letters to the same powers; only the numbers differ."
      },
      {
        "text": "\\(5x^{2}\\) and \\(8x\\)",
        "correct": false,
        "feedback": "Chose \\(5x^{2}\\) and \\(8x\\). Matched the letter \\(x\\) and ignored the power; \\(x^{2}\\) and \\(x\\) are different, so \\(5x^{2}\\) and \\(8x\\) are not like terms.",
        "misconceptionId": "G7-LIKETERMS:d7-B"
      },
      {
        "text": "\\(6xy\\) and \\(6x\\)",
        "correct": false,
        "feedback": "Chose \\(6xy\\) and \\(6x\\). Matched the number \\(6\\) on both terms and ignored the letters; \\(6xy\\) has \\(x\\) and \\(y\\), but \\(6x\\) has only \\(x\\), so they are not like terms.",
        "misconceptionId": "G7-LIKETERMS:d7-C"
      },
      {
        "text": "\\(2xy\\) and \\(5x^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2xy\\) and \\(5x^{2}\\). Counted two letters in each term and ignored which letters; \\(xy\\) has \\(x\\) and \\(y\\), but \\(x^{2}\\) has \\(x\\) twice, so they are not like terms.",
        "misconceptionId": "G7-PARTIAL:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers recognising like terms with several letters; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LIKETERMS:d7-B",
        "description": "Chose \\(5x^{2}\\) and \\(8x\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Matched the letter \\(x\\) and ignored the power; \\(x^{2}\\) and \\(x\\) are different, so \\(5x^{2}\\) and \\(8x\\) are not like terms.",
        "remediation": "Only like terms combine: same letters to the same powers. 4k + 9 stays as it is; a lone k counts as 1k."
      },
      {
        "misconceptionId": "G7-LIKETERMS:d7-C",
        "description": "Chose \\(6xy\\) and \\(6x\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Matched the number \\(6\\) on both terms and ignored the letters; \\(6xy\\) has \\(x\\) and \\(y\\), but \\(6x\\) has only \\(x\\), so they are not like terms.",
        "remediation": "Only like terms combine: same letters to the same powers. 4k + 9 stays as it is; a lone k counts as 1k."
      },
      {
        "misconceptionId": "G7-PARTIAL:d7-D",
        "description": "Chose \\(2xy\\) and \\(5x^{2}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Counted two letters in each term and ignored which letters; \\(xy\\) has \\(x\\) and \\(y\\), but \\(x^{2}\\) has \\(x\\) twice, so they are not like terms.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Expanding and factorising",
    "question": "Complete: \\(28d^{2} − 35d = 7d(\\square)\\)",
    "options": [
      {
        "text": "\\(4d + 5\\)",
        "correct": false,
        "feedback": "Chose \\(4d + 5\\). Divided both terms by \\(7d\\) (\\(28d^{2} ÷ 7d = 4d\\) and \\(35d ÷ 7d = 5\\)) but changed the minus to a plus; the sign stays: \\(4d − 5\\).",
        "misconceptionId": "G7-SIGN:d8-A"
      },
      {
        "text": "\\(4d − 5\\)",
        "correct": true,
        "feedback": "Correct. Divide each term by \\(7d\\): \\(28d^{2} ÷ 7d = 4d\\) and \\(35d ÷ 7d = 5\\), keeping the minus, so \\(4d − 5\\); check: \\(7d × 4d = 28d^{2}\\) and \\(7d × 5 = 35d\\)."
      },
      {
        "text": "\\(4d − 35\\)",
        "correct": false,
        "feedback": "Chose \\(4d − 35\\). Divided only the first term by \\(7d\\) \\((28d^{2} ÷ 7d = 4d)\\) and copied the \\(35\\) unchanged; the second term needs dividing too: \\(35d ÷ 7d = 5\\).",
        "misconceptionId": "G7-PARTIAL:d8-C"
      },
      {
        "text": "\\(4d^{2} − 5\\)",
        "correct": false,
        "feedback": "Chose \\(4d^{2} − 5\\). Divided \\(28d^{2}\\) by \\(7\\) only (\\(28 ÷ 7 = 4\\), leaving \\(d^{2}\\)) instead of by \\(7d\\); dividing by \\(7d\\) gives \\(28d^{2} ÷ 7d = 4d\\), so the bracket is \\(4d − 5\\).",
        "misconceptionId": "G7-INCOMPLETE:d8-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the missing factor of a bracket; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:d8-A",
        "description": "Chose \\(4d + 5\\)",
        "rootCause": "Sign Error (Negative Numbers) — Divided both terms by \\(7d\\) (\\(28d^{2} ÷ 7d = 4d\\) and \\(35d ÷ 7d = 5\\)) but changed the minus to a plus; the sign stays: \\(4d − 5\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-PARTIAL:d8-C",
        "description": "Chose \\(4d − 35\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Divided only the first term by \\(7d\\) \\((28d^{2} ÷ 7d = 4d)\\) and copied the \\(35\\) unchanged; the second term needs dividing too: \\(35d ÷ 7d = 5\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d8-D",
        "description": "Chose \\(4d^{2} − 5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(28d^{2}\\) by \\(7\\) only (\\(28 ÷ 7 = 4\\), leaving \\(d^{2}\\)) instead of by \\(7d\\); dividing by \\(7d\\) gives \\(28d^{2} ÷ 7d = 4d\\), so the bracket is \\(4d − 5\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "question": "A ticket costs ₹ \\(n\\). Which situation gives \\(3n + 10\\)?",
    "options": [
      {
        "text": "The cost of \\(3\\) tickets and a ₹ \\(10\\) snack",
        "correct": true,
        "feedback": "Correct. \\(3n\\) is the cost of \\(3\\) tickets, and the \\(10\\) is a ₹ \\(10\\) snack added on. With \\(n = 20\\) that is \\(3 × 20 + 10 = 70\\)."
      },
      {
        "text": "The cost of \\(13\\) tickets",
        "correct": false,
        "feedback": "Chose The cost of \\(13\\) tickets. Added the \\(3\\) and the \\(10\\) to make \\(13\\) and attached the letter, but \\(3n\\) and \\(10\\) are unlike terms. With \\(n = 20\\) that is \\(13 × 20 = 260\\), not \\(70\\).",
        "misconceptionId": "G7-LIKETERMS:d9-B"
      },
      {
        "text": "The cost of \\(10\\) tickets and a ₹ \\(3\\) snack",
        "correct": false,
        "feedback": "Chose The cost of \\(10\\) tickets and a ₹ \\(3\\) snack. Swapped the two numbers, giving the \\(10\\) to the tickets and the \\(3\\) to the snack. With \\(n = 20\\) that is \\(10 × 20 + 3 = 203\\), but \\(3n + 10\\) is \\(70\\).",
        "misconceptionId": "G7-SWAP:d9-C"
      },
      {
        "text": "The cost of \\(3\\) tickets, then ₹ \\(10\\) off",
        "correct": false,
        "feedback": "Chose The cost of \\(3\\) tickets, then ₹ \\(10\\) off. Read the plus as a discount, which is \\(3n − 10\\). With \\(n = 20\\) that is \\(3 × 20 − 10 = 50\\), but \\(3n + 10\\) is \\(3 × 20 + 10 = 70\\).",
        "misconceptionId": "G7-WORDEXPR:d9-D"
      }
    ],
    "backward": "Writing an expression from words, integer coefficients, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LIKETERMS:d9-B",
        "description": "Chose The cost of \\(13\\) tickets",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Added the \\(3\\) and the \\(10\\) to make \\(13\\) and attached the letter, but \\(3n\\) and \\(10\\) are unlike terms.",
        "remediation": "With \\(n = 20\\) that is \\(13 × 20 = 260\\), not \\(70\\)."
      },
      {
        "misconceptionId": "G7-SWAP:d9-C",
        "description": "Chose The cost of \\(10\\) tickets and a ₹ \\(3\\) snack",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two numbers, giving the \\(10\\) to the tickets and the \\(3\\) to the snack.",
        "remediation": "With \\(n = 20\\) that is \\(10 × 20 + 3 = 203\\), but \\(3n + 10\\) is \\(70\\)."
      },
      {
        "misconceptionId": "G7-WORDEXPR:d9-D",
        "description": "Chose The cost of \\(3\\) tickets, then ₹ \\(10\\) off",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Read the plus as a discount, which is \\(3n − 10\\).",
        "remediation": "With \\(n = 20\\) that is \\(3 × 20 − 10 = 50\\), but \\(3n + 10\\) is \\(3 × 20 + 10 = 70\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Formulae",
    "question": "Tank: \\(400\\) litres, losing \\(15\\) litres a minute. After \\(n\\) minutes \\(f\\) litres remain. Formula?",
    "options": [
      {
        "text": "\\(f = 15n − 400\\)",
        "correct": false,
        "feedback": "Chose \\(f = 15n − 400\\). Wrote the loss minus the start, which reverses the subtraction; the loss comes off the \\(400\\) litres, so the start comes first.",
        "misconceptionId": "G7-SIGN:d10-A"
      },
      {
        "text": "\\(f = 400 − 15n\\)",
        "correct": true,
        "feedback": "Correct. Each minute takes away \\(15\\) litres, so the litres lost are \\(15n\\) and the litres left are \\(f = 400 − 15n\\)."
      },
      {
        "text": "\\(f = 385n\\)",
        "correct": false,
        "feedback": "Chose \\(f = 385n\\). Subtracted \\(15\\) from \\(400\\) first \\((400 − 15 = 385)\\) and multiplied by the minutes, but \\(15\\) litres go every minute, so \\(15n\\) comes off \\(400\\) once.",
        "misconceptionId": "G7-OTHER:d10-C"
      },
      {
        "text": "\\(f = 400 + 15n\\)",
        "correct": false,
        "feedback": "Chose \\(f = 400 + 15n\\). Added the loss to the start, as if the tank were filling; litres lost are taken away from the \\(400\\).",
        "misconceptionId": "G7-OTHER:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers writing a formula from a rule in words; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:d10-A",
        "description": "Chose \\(f = 15n − 400\\)",
        "rootCause": "Sign Error (Negative Numbers) — Wrote the loss minus the start, which reverses the subtraction; the loss comes off the \\(400\\) litres, so the start comes first.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-OTHER:d10-C",
        "description": "Chose \\(f = 385n\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Subtracted \\(15\\) from \\(400\\) first \\((400 − 15 = 385)\\) and multiplied by the minutes, but \\(15\\) litres go every minute, so \\(15n\\) comes off \\(400\\) once.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OTHER:d10-D",
        "description": "Chose \\(f = 400 + 15n\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Added the loss to the start, as if the tank were filling; litres lost are taken away from the \\(400\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "question": "Simplify \\((3k)^{2} ÷ 3\\).",
    "options": [
      {
        "text": "\\(3k\\)",
        "correct": false,
        "feedback": "Chose \\(3k\\). Squared only the number \\((3 × 3 = 9)\\), so \\((3k)^{2}\\) became \\(9k\\), and \\(9k ÷ 3 = 3k\\). But the letter is squared too: \\((3k)^{2} = 9k^{2}\\), and \\(9k^{2} ÷ 3 = 3k^{2}\\).",
        "misconceptionId": "G7-SQUAREBR:d11-A"
      },
      {
        "text": "\\(k^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(k^{2}\\). Squared only the letter, so \\((3k)^{2}\\) became \\(3k^{2}\\), and divided that by \\(3\\) \\((3k^{2} ÷ 3 = k^{2})\\). But the \\(3\\) is squared too: \\((3k)^{2} = 9k^{2}\\), and \\(9k^{2} ÷ 3 = 3k^{2}\\).",
        "misconceptionId": "G7-SQUAREBR:d11-B"
      },
      {
        "text": "\\(2k^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2k^{2}\\). Doubled the \\(3\\) instead of squaring it \\((3 × 2 = 6)\\), so \\((3k)^{2}\\) became \\(6k^{2}\\), and \\(6k^{2} ÷ 3 = 2k^{2}\\). Squaring \\(3\\) means \\(3 × 3 = 9\\), so \\(9k^{2} ÷ 3 = 3k^{2}\\).",
        "misconceptionId": "G7-OPSWAP:d11-C"
      },
      {
        "text": "\\(3k^{2}\\)",
        "correct": true,
        "feedback": "Correct. \\((3k)^{2} = 3k × 3k = 9k^{2}\\), and \\(9k^{2} ÷ 3 = 3k^{2}\\)."
      }
    ],
    "backward": "No Stage 7 source covers squaring and dividing a term; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SQUAREBR:d11-A",
        "description": "Chose \\(3k\\)",
        "rootCause": "Square of a Product Confused (3x Squared and (3x) Squared) — Squared only the number \\((3 × 3 = 9)\\), so \\((3k)^{2}\\) became \\(9k\\), and \\(9k ÷ 3 = 3k\\).",
        "remediation": "But the letter is squared too: \\((3k)^{2} = 9k^{2}\\), and \\(9k^{2} ÷ 3 = 3k^{2}\\)."
      },
      {
        "misconceptionId": "G7-SQUAREBR:d11-B",
        "description": "Chose \\(k^{2}\\)",
        "rootCause": "Square of a Product Confused (3x Squared and (3x) Squared) — Squared only the letter, so \\((3k)^{2}\\) became \\(3k^{2}\\), and divided that by \\(3\\) \\((3k^{2} ÷ 3 = k^{2})\\).",
        "remediation": "But the \\(3\\) is squared too: \\((3k)^{2} = 9k^{2}\\), and \\(9k^{2} ÷ 3 = 3k^{2}\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d11-C",
        "description": "Chose \\(2k^{2}\\)",
        "rootCause": "Wrong Operation Substituted — Doubled the \\(3\\) instead of squaring it \\((3 × 2 = 6)\\), so \\((3k)^{2}\\) became \\(6k^{2}\\), and \\(6k^{2} ÷ 3 = 2k^{2}\\).",
        "remediation": "Squaring \\(3\\) means \\(3 × 3 = 9\\), so \\(9k^{2} ÷ 3 = 3k^{2}\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "question": "Solve \\(\\frac{d}{2} + 5 = 12\\).",
    "options": [
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Doubled the \\(12\\) only, \\(12 × 2 = 24\\), and then took away \\(5\\), \\(24 − 5 = 19\\); the \\(5\\) must be doubled too, \\(5 × 2 = 10\\) and \\(24 − 10 = 14\\), or take it away first, \\(12 − 5 = 7\\) and \\(7 × 2 = 14\\).",
        "misconceptionId": "G7-INCOMPLETE:d12-A"
      },
      {
        "text": "\\(34\\)",
        "correct": false,
        "feedback": "Chose \\(34\\). Added \\(5\\) to \\(12\\), \\(12 + 5 = 17\\), instead of taking it away, then doubled, \\(17 × 2 = 34\\); the added \\(5\\) comes off, \\(12 − 5 = 7\\), and \\(7 × 2 = 14\\).",
        "misconceptionId": "G7-OPSWAP:d12-B"
      },
      {
        "text": "\\(14\\)",
        "correct": true,
        "feedback": "Correct. Subtract \\(5\\): \\(\\frac{d}{2} = 12 − 5 = 7\\), then multiply by \\(2\\): \\(d = 7 × 2 = 14\\)."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Subtracted \\(5\\) from \\(12\\), \\(12 − 5 = 7\\), and stopped with \\(\\frac{d}{2} = 7\\); that is half the unknown, so double it, \\(7 × 2 = 14\\).",
        "misconceptionId": "G7-SOLVEEND:d12-D"
      }
    ],
    "backward": "No Stage 7 source covers solving an equation with a fractional coefficient; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d12-A",
        "description": "Chose \\(19\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Doubled the \\(12\\) only, \\(12 × 2 = 24\\), and then took away \\(5\\), \\(24 − 5 = 19\\); the \\(5\\) must be doubled too, \\(5 × 2 = 10\\) and \\(24 − 10 = 14\\), or take it away first, \\(12 − 5 = 7\\) and \\(7 × 2 = 14\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-OPSWAP:d12-B",
        "description": "Chose \\(34\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(5\\) to \\(12\\), \\(12 + 5 = 17\\), instead of taking it away, then doubled, \\(17 × 2 = 34\\); the added \\(5\\) comes off, \\(12 − 5 = 7\\), and \\(7 × 2 = 14\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SOLVEEND:d12-D",
        "description": "Chose \\(7\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Subtracted \\(5\\) from \\(12\\), \\(12 − 5 = 7\\), and stopped with \\(\\frac{d}{2} = 7\\); that is half the unknown, so double it, \\(7 × 2 = 14\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Letters, terms and substitution",
    "question": "Work out \\(3x^{2} − 5\\) when \\(x = −4\\).",
    "options": [
      {
        "text": "\\(−53\\)",
        "correct": false,
        "feedback": "Chose \\(−53\\). Squared \\(−4\\) as \\(−16\\) and kept the minus sign (\\(3 × (−16) = −48\\), then \\(−48 − 5 = −53\\)); \\((−4) × (−4) = 16\\), so \\(3 × 16 = 48\\) and \\(48 − 5 = 43\\).",
        "misconceptionId": "G7-SIGN:d13-A"
      },
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). Worked out \\(3 × (−4)^{2} = 3 × 16 = 48\\) and stopped without taking away \\(5\\); the value is \\(48 − 5 = 43\\).",
        "misconceptionId": "G7-SOLVEEND:d13-B"
      },
      {
        "text": "\\(139\\)",
        "correct": false,
        "feedback": "Chose \\(139\\). Squared the \\(3\\) as well \\(((3 × (−4))^{2} = (−12)^{2} = 144)\\) and then took away \\(5\\) \\((144 − 5 = 139)\\); the square belongs to \\(x\\) alone, so \\(3 × 16 = 48\\) and \\(48 − 5 = 43\\).",
        "misconceptionId": "G7-SQUAREBR:d13-C"
      },
      {
        "text": "\\(43\\)",
        "correct": true,
        "feedback": "Correct. \\((−4)^{2} = 16\\), so \\(3 × 16 = 48\\); then \\(48 − 5 = 43\\)."
      }
    ],
    "backward": "Substituting into an expression with the order of operations, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:d13-A",
        "description": "Chose \\(−53\\)",
        "rootCause": "Sign Error (Negative Numbers) — Squared \\(−4\\) as \\(−16\\) and kept the minus sign (\\(3 × (−16) = −48\\), then \\(−48 − 5 = −53\\)); \\((−4) × (−4) = 16\\), so \\(3 × 16 = 48\\) and \\(48 − 5 = 43\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-SOLVEEND:d13-B",
        "description": "Chose \\(48\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Worked out \\(3 × (−4)^{2} = 3 × 16 = 48\\) and stopped without taking away \\(5\\); the value is \\(48 − 5 = 43\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G7-SQUAREBR:d13-C",
        "description": "Chose \\(139\\)",
        "rootCause": "Square of a Product Confused (3x Squared and (3x) Squared) — Squared the \\(3\\) as well \\(((3 × (−4))^{2} = (−12)^{2} = 144)\\) and then took away \\(5\\) \\((144 − 5 = 139)\\); the square belongs to \\(x\\) alone, so \\(3 × 16 = 48\\) and \\(48 − 5 = 43\\).",
        "remediation": "In 3x² only x is squared; in (3x)² the whole 3x is squared, so (3x)² = 9x². Work the power before the multiplying outside it."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Expanding and factorising",
    "question": "Expand \\(5n(3n + 2)\\).",
    "options": [
      {
        "text": "\\(15n^{2} + 2\\)",
        "correct": false,
        "feedback": "Chose \\(15n^{2} + 2\\). Multiplied only the first term \\((5n × 3n = 15n^{2})\\) and left the \\(2\\) alone; the \\(2\\) needs multiplying by \\(5n\\) too: \\(5n × 2 = 10n\\).",
        "misconceptionId": "G7-PARTIAL:d14-A"
      },
      {
        "text": "\\(15n^{2} + 10\\)",
        "correct": false,
        "feedback": "Chose \\(15n^{2} + 10\\). Multiplied the second term as \\(5 × 2 = 10\\) and lost the letter; the \\(5n\\) multiplies the \\(2\\), so \\(5n × 2 = 10n\\) and the second term keeps its letter.",
        "misconceptionId": "G7-WRONGOP:d14-B"
      },
      {
        "text": "\\(15n^{2} + 10n\\)",
        "correct": true,
        "feedback": "Correct. Multiply each term by \\(5n\\): \\(5n × 3n = 15n^{2}\\) and \\(5n × 2 = 10n\\), so \\(15n^{2} + 10n\\)."
      },
      {
        "text": "\\(13n + 2\\)",
        "correct": false,
        "feedback": "Chose \\(13n + 2\\). Added \\(5n\\) to each term inside instead of multiplying: \\(3n + 5n = 8n\\) and \\(2 + 5n\\), giving \\(8n + 5n + 2 = 13n + 2\\); multiplying gives \\(5n × 3n = 15n^{2}\\) and \\(5n × 2 = 10n\\).",
        "misconceptionId": "G7-OPSWAP:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers expanding a bracket with a letter outside; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARTIAL:d14-A",
        "description": "Chose \\(15n^{2} + 2\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied only the first term \\((5n × 3n = 15n^{2})\\) and left the \\(2\\) alone; the \\(2\\) needs multiplying by \\(5n\\) too: \\(5n × 2 = 10n\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G7-WRONGOP:d14-B",
        "description": "Chose \\(15n^{2} + 10\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the second term as \\(5 × 2 = 10\\) and lost the letter; the \\(5n\\) multiplies the \\(2\\), so \\(5n × 2 = 10n\\) and the second term keeps its letter.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-OPSWAP:d14-D",
        "description": "Chose \\(13n + 2\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(5n\\) to each term inside instead of multiplying: \\(3n + 5n = 8n\\) and \\(2 + 5n\\), giving \\(8n + 5n + 2 = 13n + 2\\); multiplying gives \\(5n × 3n = 15n^{2}\\) and \\(5n × 2 = 10n\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "question": "Which expression means three times the sum of \\(y\\) and \\(4\\)?",
    "options": [
      {
        "text": "\\(3(y + 4)\\)",
        "correct": true,
        "feedback": "Correct. The sum of \\(y\\) and \\(4\\) is \\(y + 4\\), and it needs a bracket so that three times applies to the whole sum: \\(3(y + 4)\\). With \\(y = 1\\) that is \\(3 × 5 = 15\\)."
      },
      {
        "text": "\\(4(y + 3)\\)",
        "correct": false,
        "feedback": "Chose \\(4(y + 3)\\). Swapped the \\(3\\) and the \\(4\\), so the sum became \\(y + 3\\) and the multiplier \\(4\\). With \\(y = 1\\) that gives \\(4 × 4 = 16\\), not \\(15\\).",
        "misconceptionId": "G7-SWAP:d15-B"
      },
      {
        "text": "\\(3y + 4\\)",
        "correct": false,
        "feedback": "Chose \\(3y + 4\\). Multiplied only \\(y\\) by \\(3\\) and left the \\(4\\) outside, so the \\(3\\) does not reach the whole sum. With \\(y = 1\\), three times the sum is \\(3 × 5 = 15\\), but \\(3y + 4\\) is \\(3 + 4 = 7\\).",
        "misconceptionId": "G7-PARTIAL:d15-C"
      },
      {
        "text": "\\(y + 12\\)",
        "correct": false,
        "feedback": "Chose \\(y + 12\\). Multiplied only the \\(4\\) by \\(3\\), getting \\(12\\), and added \\(y\\) whole. With \\(y = 1\\) that gives \\(1 + 12 = 13\\), but three times the sum is \\(3 × 5 = 15\\).",
        "misconceptionId": "G7-INCOMPLETE:d15-D"
      }
    ],
    "backward": "No Stage 7 source covers writing a bracketed expression from words; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SWAP:d15-B",
        "description": "Chose \\(4(y + 3)\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the \\(3\\) and the \\(4\\), so the sum became \\(y + 3\\) and the multiplier \\(4\\).",
        "remediation": "With \\(y = 1\\) that gives \\(4 × 4 = 16\\), not \\(15\\)."
      },
      {
        "misconceptionId": "G7-PARTIAL:d15-C",
        "description": "Chose \\(3y + 4\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied only \\(y\\) by \\(3\\) and left the \\(4\\) outside, so the \\(3\\) does not reach the whole sum.",
        "remediation": "With \\(y = 1\\), three times the sum is \\(3 × 5 = 15\\), but \\(3y + 4\\) is \\(3 + 4 = 7\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d15-D",
        "description": "Chose \\(y + 12\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(4\\) by \\(3\\), getting \\(12\\), and added \\(y\\) whole.",
        "remediation": "With \\(y = 1\\) that gives \\(1 + 12 = 13\\), but three times the sum is \\(3 × 5 = 15\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Formulae",
    "question": "\\(q = 6n + 18\\). Which rearrangement is correct?",
    "options": [
      {
        "text": "\\(n = \\frac{q}{6} − 18\\)",
        "correct": false,
        "feedback": "Chose \\(n = \\frac{q}{6} − 18\\). Divided only \\(q\\) by \\(6\\) and left the \\(18\\) alone; with \\(n = 5\\), \\(q = 6 × 5 + 18 = 48\\), and \\(48 ÷ 6 − 18 = −10\\), not \\(5\\).",
        "misconceptionId": "G7-PARTIAL:d16-A"
      },
      {
        "text": "\\(n = \\frac{(q − 18)}{6}\\)",
        "correct": true,
        "feedback": "Correct. Subtract \\(18\\) from both sides: \\(q − 18 = 6n\\), then divide both sides by \\(6\\): \\(n = \\frac{(q − 18)}{6}\\). Check: \\(q = 48\\) gives \\(48 − 18 = 30\\) and \\(30 ÷ 6 = 5\\)."
      },
      {
        "text": "\\(n = \\frac{(q + 18)}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(n = \\frac{(q + 18)}{6}\\). Added \\(18\\) to \\(q\\) instead of subtracting it; with \\(n = 5\\), \\(q = 6 × 5 + 18 = 48\\), and \\(48 + 18 = 66\\), so \\(66 ÷ 6 = 11\\), not \\(5\\).",
        "misconceptionId": "G7-OPSWAP:d16-C"
      },
      {
        "text": "\\(n = q − 3\\)",
        "correct": false,
        "feedback": "Chose \\(n = q − 3\\). Divided only the \\(18\\) by \\(6\\) \\((18 ÷ 6 = 3)\\) and subtracted that from \\(q\\); with \\(n = 5\\), \\(q = 6 × 5 + 18 = 48\\), and \\(48 − 3 = 45\\), not \\(5\\).",
        "misconceptionId": "G7-INCOMPLETE:d16-D"
      }
    ],
    "backward": "No Stage 7 source covers changing the subject of a two-step formula; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARTIAL:d16-A",
        "description": "Chose \\(n = \\frac{q}{6} − 18\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Divided only \\(q\\) by \\(6\\) and left the \\(18\\) alone; with \\(n = 5\\), \\(q = 6 × 5 + 18 = 48\\), and \\(48 ÷ 6 − 18 = −10\\), not \\(5\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G7-OPSWAP:d16-C",
        "description": "Chose \\(n = \\frac{(q + 18)}{6}\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(18\\) to \\(q\\) instead of subtracting it; with \\(n = 5\\), \\(q = 6 × 5 + 18 = 48\\), and \\(48 + 18 = 66\\), so \\(66 ÷ 6 = 11\\), not \\(5\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d16-D",
        "description": "Chose \\(n = q − 3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the \\(18\\) by \\(6\\) \\((18 ÷ 6 = 3)\\) and subtracted that from \\(q\\); with \\(n = 5\\), \\(q = 6 × 5 + 18 = 48\\), and \\(48 − 3 = 45\\), not \\(5\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "question": "Find the missing term: \\(9p + (\\square) = 14p − 6\\).",
    "options": [
      {
        "text": "\\(5p\\)",
        "correct": false,
        "feedback": "Chose \\(5p\\). Took \\(9p\\) from \\(14p\\) \\((14 − 9 = 5)\\) and left out the \\(−6\\), so the term does not match the right side. The missing term keeps the \\(−6\\): \\(5p − 6\\).",
        "misconceptionId": "G7-INCOMPLETE:d17-A"
      },
      {
        "text": "\\(23p − 6\\)",
        "correct": false,
        "feedback": "Chose \\(23p − 6\\). Added \\(9p\\) to \\(14p\\) \\((9 + 14 = 23)\\) instead of taking it away. The missing term is what is left after taking \\(9p\\) from \\(14p − 6\\): \\(14p − 9p = 5p\\), so \\(5p − 6\\).",
        "misconceptionId": "G7-OPSWAP:d17-B"
      },
      {
        "text": "\\(5p + 6\\)",
        "correct": false,
        "feedback": "Chose \\(5p + 6\\). Took \\(9p\\) from \\(14p\\) to get \\(5p\\) but changed \\(−6\\) to a positive \\(6\\), as if the number had crossed an equals sign and flipped. Nothing moves with the \\(6\\): it stays \\(−6\\), so \\(5p − 6\\).",
        "misconceptionId": "G7-INEQUALITY:d17-C"
      },
      {
        "text": "\\(5p − 6\\)",
        "correct": true,
        "feedback": "Correct. The missing term is the right side minus \\(9p\\): \\(14p − 9p = 5p\\), so \\(5p − 6\\). Check: \\(9p + 5p − 6 = 14p − 6\\)."
      }
    ],
    "backward": "No Stage 7 source covers finding a missing term; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d17-A",
        "description": "Chose \\(5p\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\(9p\\) from \\(14p\\) \\((14 − 9 = 5)\\) and left out the \\(−6\\), so the term does not match the right side.",
        "remediation": "The missing term keeps the \\(−6\\): \\(5p − 6\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d17-B",
        "description": "Chose \\(23p − 6\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(9p\\) to \\(14p\\) \\((9 + 14 = 23)\\) instead of taking it away.",
        "remediation": "The missing term is what is left after taking \\(9p\\) from \\(14p − 6\\): \\(14p − 9p = 5p\\), so \\(5p − 6\\)."
      },
      {
        "misconceptionId": "G7-INEQUALITY:d17-C",
        "description": "Chose \\(5p + 6\\)",
        "rootCause": "Inequality Direction Reversed — Took \\(9p\\) from \\(14p\\) to get \\(5p\\) but changed \\(−6\\) to a positive \\(6\\), as if the number had crossed an equals sign and flipped.",
        "remediation": "Nothing moves with the \\(6\\): it stays \\(−6\\), so \\(5p − 6\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "question": "Which value makes \\(4d − 6 = 14\\) true?",
    "options": [
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Added \\(6\\) to \\(14\\), \\(14 + 6 = 20\\), and stopped with \\(4d = 20\\); putting \\(d = 20\\) in gives \\(4 × 20 − 6 = 74\\), not \\(14\\), so divide by \\(4\\) as well.",
        "misconceptionId": "G7-SOLVEEND:d18-A"
      },
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. Putting \\(d = 5\\) in gives \\(4 × 5 − 6 = 20 − 6 = 14\\), which matches."
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Added \\(6\\) to \\(14\\), \\(14 + 6 = 20\\), and then subtracted the \\(4\\) instead of dividing by it, \\(20 − 4 = 16\\); putting \\(d = 16\\) in gives \\(4 × 16 − 6 = 58\\), not \\(14\\).",
        "misconceptionId": "G7-OPSWAP:d18-C"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Subtracted \\(6\\) from \\(14\\), \\(14 − 6 = 8\\), instead of adding it back, then divided, \\(8 ÷ 4 = 2\\); putting \\(d = 2\\) in gives \\(4 × 2 − 6 = 2\\), not \\(14\\).",
        "misconceptionId": "G7-OPSWAP:d18-D"
      }
    ],
    "backward": "Solving an equation with whole-number coefficients and the unknown on one side, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SOLVEEND:d18-A",
        "description": "Chose \\(20\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Added \\(6\\) to \\(14\\), \\(14 + 6 = 20\\), and stopped with \\(4d = 20\\); putting \\(d = 20\\) in gives \\(4 × 20 − 6 = 74\\), not \\(14\\), so divide by \\(4\\) as well.",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G7-OPSWAP:d18-C",
        "description": "Chose \\(16\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(6\\) to \\(14\\), \\(14 + 6 = 20\\), and then subtracted the \\(4\\) instead of dividing by it, \\(20 − 4 = 16\\); putting \\(d = 16\\) in gives \\(4 × 16 − 6 = 58\\), not \\(14\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-OPSWAP:d18-D",
        "description": "Chose \\(2\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(6\\) from \\(14\\), \\(14 − 6 = 8\\), instead of adding it back, then divided, \\(8 ÷ 4 = 2\\); putting \\(d = 2\\) in gives \\(4 × 2 − 6 = 2\\), not \\(14\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Letters, terms and substitution",
    "question": "Find the value of \\(5 − 2x^{3}\\) when \\(x = −3\\).",
    "options": [
      {
        "text": "\\(59\\)",
        "correct": true,
        "feedback": "Correct. \\((−3) × (−3) × (−3) = −27\\), so \\(2x^{3} = 2 × (−27) = −54\\); then \\(5 − (−54) = 5 + 54 = 59\\)."
      },
      {
        "text": "\\(−49\\)",
        "correct": false,
        "feedback": "Chose \\(−49\\). Cubed \\(−3\\) as \\(27\\) and worked out \\(5 − 2 × 27 = 5 − 54 = −49\\); the cube of a negative number is negative, \\((−3) × (−3) × (−3) = −27\\), so \\(5 − 2 × (−27) = 5 + 54 = 59\\).",
        "misconceptionId": "G7-SIGN:d19-B"
      },
      {
        "text": "\\(54\\)",
        "correct": false,
        "feedback": "Chose \\(54\\). Worked out \\(2 × (−27) = −54\\) and took it away as \\(54\\) \\((−(−54) = 54)\\), but left out the \\(5\\); the value is \\(5 + 54 = 59\\).",
        "misconceptionId": "G7-INCOMPLETE:d19-C"
      },
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). Read \\(x^{3}\\) as \\(3x\\), so \\(x^{3}\\) became \\(3 × (−3) = −9\\), and then worked out \\(5 − 2 × (−9) = 5 + 18 = 23\\); \\(x^{3}\\) means \\(x × x × x\\), which is \\((−3) × (−3) × (−3) = −27\\), so \\(5 − 2 × (−27) = 59\\).",
        "misconceptionId": "G7-NOTATION:d19-D"
      }
    ],
    "backward": "No Stage 7 source covers substituting a negative value into a cube; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:d19-B",
        "description": "Chose \\(−49\\)",
        "rootCause": "Sign Error (Negative Numbers) — Cubed \\(−3\\) as \\(27\\) and worked out \\(5 − 2 × 27 = 5 − 54 = −49\\); the cube of a negative number is negative, \\((−3) × (−3) × (−3) = −27\\), so \\(5 − 2 × (−27) = 5 + 54 = 59\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d19-C",
        "description": "Chose \\(54\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Worked out \\(2 × (−27) = −54\\) and took it away as \\(54\\) \\((−(−54) = 54)\\), but left out the \\(5\\); the value is \\(5 + 54 = 59\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-NOTATION:d19-D",
        "description": "Chose \\(23\\)",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Read \\(x^{3}\\) as \\(3x\\), so \\(x^{3}\\) became \\(3 × (−3) = −9\\), and then worked out \\(5 − 2 × (−9) = 5 + 18 = 23\\); \\(x^{3}\\) means \\(x × x × x\\), which is \\((−3) × (−3) × (−3) = −27\\), so \\(5 − 2 × (−27) = 59\\).",
        "remediation": "3n means 3 × n, n² means n × n and pq means p × q. Write the multiplication sign in before substituting."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Expanding and factorising",
    "question": "Expand and simplify \\(3(4y + 5) − 2(y + 6)\\).",
    "options": [
      {
        "text": "\\(10y − 7\\)",
        "correct": false,
        "feedback": "Chose \\(10y − 7\\). Multiplied only the first term of the first bracket \\((3 × 4y = 12y)\\) and left the \\(5\\) alone, giving \\(12y + 5 − 2y − 12 = 10y − 7\\); the \\(5\\) needs multiplying too: \\(3 × 5 = 15\\).",
        "misconceptionId": "G7-PARTIAL:d20-A"
      },
      {
        "text": "\\(10y + 27\\)",
        "correct": false,
        "feedback": "Chose \\(10y + 27\\). Took \\(−2 × 6\\) as positive, writing the second bracket as \\(−2y + 12\\), so \\(12y + 15 − 2y + 12 = 10y + 27\\); but \\(−2 × 6 = −12\\), so the working is \\(12y + 15 − 2y − 12 = 10y + 3\\).",
        "misconceptionId": "G7-OTHER:d20-B"
      },
      {
        "text": "\\(10y + 3\\)",
        "correct": true,
        "feedback": "Correct. \\(3(4y + 5) = 12y + 15\\) and \\(2(y + 6) = 2y + 12\\); subtracting gives \\(12y + 15 − 2y − 12 = 10y + 3\\)."
      },
      {
        "text": "\\(14y + 27\\)",
        "correct": false,
        "feedback": "Chose \\(14y + 27\\). Added the second bracket instead of subtracting it \\((12y + 15 + 2y + 12 = 14y + 27)\\); the minus in front of \\(2(y + 6)\\) means \\(−2y − 12\\), so \\(12y + 15 − 2y − 12 = 10y + 3\\).",
        "misconceptionId": "G7-OPSWAP:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers expanding two brackets and collecting like terms; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARTIAL:d20-A",
        "description": "Chose \\(10y − 7\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied only the first term of the first bracket \\((3 × 4y = 12y)\\) and left the \\(5\\) alone, giving \\(12y + 5 − 2y − 12 = 10y − 7\\); the \\(5\\) needs multiplying too: \\(3 × 5 = 15\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G7-OTHER:d20-B",
        "description": "Chose \\(10y + 27\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Took \\(−2 × 6\\) as positive, writing the second bracket as \\(−2y + 12\\), so \\(12y + 15 − 2y + 12 = 10y + 27\\); but \\(−2 × 6 = −12\\), so the working is \\(12y + 15 − 2y − 12 = 10y + 3\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OPSWAP:d20-D",
        "description": "Chose \\(14y + 27\\)",
        "rootCause": "Wrong Operation Substituted — Added the second bracket instead of subtracting it \\((12y + 15 + 2y + 12 = 14y + 27)\\); the minus in front of \\(2(y + 6)\\) means \\(−2y − 12\\), so \\(12y + 15 − 2y − 12 = 10y + 3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "question": "Which expression gives the perimeter of a rectangle with length \\(2k + 5\\) and width \\(k\\)?",
    "options": [
      {
        "text": "\\(5k + 10\\)",
        "correct": false,
        "feedback": "Chose \\(5k + 10\\). Counted both lengths but only one width, \\(2(2k + 5) + k\\), so a side is missing. With \\(k = 1\\) the sides are \\(7\\), \\(1\\), \\(7\\), \\(1\\) and total \\(16\\), not \\(5 + 10 = 15\\).",
        "misconceptionId": "G7-PARTIAL:d21-A"
      },
      {
        "text": "\\(3k + 5\\)",
        "correct": false,
        "feedback": "Chose \\(3k + 5\\). Added one length and one width, \\((2k + 5) + k\\), and stopped at half the way round. With \\(k = 1\\) that is \\(7 + 1 = 8\\), half of the true \\(16\\).",
        "misconceptionId": "G7-PERIMEXPR:d21-B"
      },
      {
        "text": "\\(6k + 5\\)",
        "correct": false,
        "feedback": "Chose \\(6k + 5\\). Doubled the letter terms but wrote the \\(5\\) once, \\(4k + 2k + 5\\), though both lengths contain a \\(5\\). With \\(k = 1\\) that gives \\(6 + 5 = 11\\), not \\(16\\).",
        "misconceptionId": "G7-PERIMEXPR:d21-C"
      },
      {
        "text": "\\(6k + 10\\)",
        "correct": true,
        "feedback": "Correct. Two lengths and two widths: \\(2(2k + 5) + 2k = 4k + 10 + 2k = 6k + 10\\). With \\(k = 1\\) the sides are \\(7\\), \\(1\\), \\(7\\), \\(1\\), and \\(7 + 1 + 7 + 1 = 16 = 6 + 10\\)."
      }
    ],
    "backward": "No Stage 7 source covers a perimeter written as an expression; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARTIAL:d21-A",
        "description": "Chose \\(5k + 10\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Counted both lengths but only one width, \\(2(2k + 5) + k\\), so a side is missing.",
        "remediation": "With \\(k = 1\\) the sides are \\(7\\), \\(1\\), \\(7\\), \\(1\\) and total \\(16\\), not \\(5 + 10 = 15\\)."
      },
      {
        "misconceptionId": "G7-PERIMEXPR:d21-B",
        "description": "Chose \\(3k + 5\\)",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Added one length and one width, \\((2k + 5) + k\\), and stopped at half the way round.",
        "remediation": "With \\(k = 1\\) that is \\(7 + 1 = 8\\), half of the true \\(16\\)."
      },
      {
        "misconceptionId": "G7-PERIMEXPR:d21-C",
        "description": "Chose \\(6k + 5\\)",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Doubled the letter terms but wrote the \\(5\\) once, \\(4k + 2k + 5\\), though both lengths contain a \\(5\\).",
        "remediation": "With \\(k = 1\\) that gives \\(6 + 5 = 11\\), not \\(16\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Formulae",
    "question": "\\(p = 2l + 2w\\). The perimeter is \\(1100\\) cm and \\(l = 300\\) cm. Find the width.",
    "options": [
      {
        "text": "\\(500\\) cm",
        "correct": false,
        "feedback": "Chose \\(500\\) cm. Took twice the length off the perimeter (\\(2 × 300 = 600\\) and \\(1100 − 600 = 500\\)) and stopped, but that leaves twice the width, so it still needs halving.",
        "misconceptionId": "G7-PERIMEXPR:d22-A"
      },
      {
        "text": "\\(400\\) cm",
        "correct": false,
        "feedback": "Chose \\(400\\) cm. Took the length off once \\((1100 − 300 = 800)\\) and halved it \\((800 ÷ 2 = 400)\\), but the length appears twice in the perimeter, so \\(600\\) comes off.",
        "misconceptionId": "G7-PERIMEXPR:d22-B"
      },
      {
        "text": "\\(250\\) cm",
        "correct": true,
        "feedback": "Correct. Twice the length is \\(2 × 300 = 600\\), so twice the width is \\(1100 − 600 = 500\\), and the width is \\(500 ÷ 2 = 250\\)."
      },
      {
        "text": "\\(275\\) cm",
        "correct": false,
        "feedback": "Chose \\(275\\) cm. Divided the perimeter by \\(4\\) \\((1100 ÷ 4 = 275)\\) as if all four sides were equal, but the length is \\(300\\), so the sides differ.",
        "misconceptionId": "G7-LIKETERMS:d22-D"
      }
    ],
    "backward": "No Stage 7 source covers using a formula to work back for a letter; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERIMEXPR:d22-A",
        "description": "Chose \\(500\\) cm",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Took twice the length off the perimeter (\\(2 × 300 = 600\\) and \\(1100 − 600 = 500\\)) and stopped, but that leaves twice the width, so it still needs halving.",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      },
      {
        "misconceptionId": "G7-PERIMEXPR:d22-B",
        "description": "Chose \\(400\\) cm",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Took the length off once \\((1100 − 300 = 800)\\) and halved it \\((800 ÷ 2 = 400)\\), but the length appears twice in the perimeter, so \\(600\\) comes off.",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      },
      {
        "misconceptionId": "G7-LIKETERMS:d22-D",
        "description": "Chose \\(275\\) cm",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Divided the perimeter by \\(4\\) \\((1100 ÷ 4 = 275)\\) as if all four sides were equal, but the length is \\(300\\), so the sides differ.",
        "remediation": "Only like terms combine: same letters to the same powers. 4k + 9 stays as it is; a lone k counts as 1k."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "question": "Simplify \\((8f + 5) − (3f + 9)\\).",
    "options": [
      {
        "text": "\\(5f − 4\\)",
        "correct": true,
        "feedback": "Correct. The minus before the bracket changes every sign: \\(−(3f + 9) = −3f − 9\\). Then \\(8f − 3f = 5f\\) and \\(5 − 9 = −4\\), so \\(5f − 4\\)."
      },
      {
        "text": "\\(5f + 14\\)",
        "correct": false,
        "feedback": "Chose \\(5f + 14\\). Changed the sign of \\(3f\\) only and left \\(9\\) unchanged, so the bracket became \\(−3f + 9\\). The minus changes every term: \\(−(3f + 9) = −3f − 9\\), so \\(8f + 5 − 3f − 9 = 5f − 4\\).",
        "misconceptionId": "G7-SIGN:d23-B"
      },
      {
        "text": "\\(11f + 14\\)",
        "correct": false,
        "feedback": "Chose \\(11f + 14\\). Dropped the brackets without changing any sign, so the subtraction turned into an addition (\\(8 + 3 = 11\\) and \\(5 + 9 = 14\\)). The minus changes every term: \\(8f + 5 − 3f − 9 = 5f − 4\\).",
        "misconceptionId": "G7-SIGN:d23-C"
      },
      {
        "text": "\\(5f + 4\\)",
        "correct": false,
        "feedback": "Chose \\(5f + 4\\). Subtracted \\(5\\) from \\(9\\) \\((9 − 5 = 4)\\) instead of \\(9\\) from \\(5\\), reversing the numbers. The numbers give \\(5 − 9 = −4\\), so \\(5f − 4\\).",
        "misconceptionId": "G7-WRONGOP:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers subtracting a bracket; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:d23-B",
        "description": "Chose \\(5f + 14\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changed the sign of \\(3f\\) only and left \\(9\\) unchanged, so the bracket became \\(−3f + 9\\).",
        "remediation": "The minus changes every term: \\(−(3f + 9) = −3f − 9\\), so \\(8f + 5 − 3f − 9 = 5f − 4\\)."
      },
      {
        "misconceptionId": "G7-SIGN:d23-C",
        "description": "Chose \\(11f + 14\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the brackets without changing any sign, so the subtraction turned into an addition (\\(8 + 3 = 11\\) and \\(5 + 9 = 14\\)).",
        "remediation": "The minus changes every term: \\(8f + 5 − 3f − 9 = 5f − 4\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:d23-D",
        "description": "Chose \\(5f + 4\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(5\\) from \\(9\\) \\((9 − 5 = 4)\\) instead of \\(9\\) from \\(5\\), reversing the numbers.",
        "remediation": "The numbers give \\(5 − 9 = −4\\), so \\(5f − 4\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "question": "Solve \\(6x − 3 = 2x + 13\\).",
    "options": [
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Collected to \\(4x = 16\\) but divided by the \\(2\\) of \\(2x\\), \\(16 ÷ 2 = 8\\); the divisor is the collected coefficient, \\(6 − 2 = 4\\), so \\(16 ÷ 4 = 4\\).",
        "misconceptionId": "G7-DEGREE:d24-A"
      },
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. Take \\(2x\\) from both sides: \\(4x − 3 = 13\\); add \\(3\\): \\(4x = 16\\); divide by \\(4\\): \\(x = 4\\)."
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Added \\(2x\\) to the left, \\(6x + 2x = 8x\\), instead of taking it away, and \\(13 + 3 = 16\\), then divided, \\(16 ÷ 8 = 2\\); the \\(2x\\) crosses with a changed sign, \\(6x − 2x = 4x\\), so \\(16 ÷ 4 = 4\\).",
        "misconceptionId": "G7-OPSWAP:d24-C"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Collected to \\(4x = 16\\) and stopped, giving the value of \\(4x\\) as \\(x\\); one more step divides by \\(4\\), \\(16 ÷ 4 = 4\\).",
        "misconceptionId": "G7-SOLVEEND:d24-D"
      }
    ],
    "backward": "No Stage 7 source covers an equation with the unknown on both sides; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DEGREE:d24-A",
        "description": "Chose \\(8\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Collected to \\(4x = 16\\) but divided by the \\(2\\) of \\(2x\\), \\(16 ÷ 2 = 8\\); the divisor is the collected coefficient, \\(6 − 2 = 4\\), so \\(16 ÷ 4 = 4\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G7-OPSWAP:d24-C",
        "description": "Chose \\(2\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(2x\\) to the left, \\(6x + 2x = 8x\\), instead of taking it away, and \\(13 + 3 = 16\\), then divided, \\(16 ÷ 8 = 2\\); the \\(2x\\) crosses with a changed sign, \\(6x − 2x = 4x\\), so \\(16 ÷ 4 = 4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SOLVEEND:d24-D",
        "description": "Chose \\(16\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Collected to \\(4x = 16\\) and stopped, giving the value of \\(4x\\) as \\(x\\); one more step divides by \\(4\\), \\(16 ÷ 4 = 4\\).",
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
    "clusterName": "Letters, terms and substitution",
    "question": "\\(d = −2\\) is used in \\(2 + 7d^{3}\\). What is the value?",
    "options": [
      {
        "text": "\\(−72\\)",
        "correct": false,
        "feedback": "Chose \\(−72\\). Added \\(2 + 7 = 9\\) first and then multiplied by the cube \\((9 × (−8) = −72)\\); the cube belongs to \\(d\\) alone, so \\(7 × (−8) = −56\\) and \\(2 + (−56) = −54\\).",
        "misconceptionId": "G7-SQUAREBR:r1-A"
      },
      {
        "text": "\\(−54\\)",
        "correct": true,
        "feedback": "Correct. \\((−2) × (−2) × (−2) = −8\\), so \\(7d^{3} = 7 × (−8) = −56\\); then \\(2 + (−56) = −54\\)."
      },
      {
        "text": "\\(−56\\)",
        "correct": false,
        "feedback": "Chose \\(−56\\). Worked out the cube term, \\(7 × (−8) = −56\\), and left out the \\(2\\); the value is \\(2 + (−56) = −54\\).",
        "misconceptionId": "G7-INCOMPLETE:r1-C"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Squared \\(d\\) instead of cubing it \\(((−2) × (−2) = 4)\\), then \\(7 × 4 = 28\\) and \\(2 + 28 = 30\\); \\(d^{3}\\) has three factors, \\((−2) × (−2) × (−2) = −8\\), so \\(7 × (−8) = −56\\) and \\(2 + (−56) = −54\\).",
        "misconceptionId": "G7-SQUAREBR:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for substituting a negative value into a cube.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SQUAREBR:r1-A",
        "description": "Chose \\(−72\\)",
        "rootCause": "Square of a Product Confused (3x Squared and (3x) Squared) — Added \\(2 + 7 = 9\\) first and then multiplied by the cube \\((9 × (−8) = −72)\\); the cube belongs to \\(d\\) alone, so \\(7 × (−8) = −56\\) and \\(2 + (−56) = −54\\).",
        "remediation": "In 3x² only x is squared; in (3x)² the whole 3x is squared, so (3x)² = 9x². Work the power before the multiplying outside it."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r1-C",
        "description": "Chose \\(−56\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Worked out the cube term, \\(7 × (−8) = −56\\), and left out the \\(2\\); the value is \\(2 + (−56) = −54\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-SQUAREBR:r1-D",
        "description": "Chose \\(30\\)",
        "rootCause": "Square of a Product Confused (3x Squared and (3x) Squared) — Squared \\(d\\) instead of cubing it \\(((−2) × (−2) = 4)\\), then \\(7 × 4 = 28\\) and \\(2 + 28 = 30\\); \\(d^{3}\\) has three factors, \\((−2) × (−2) × (−2) = −8\\), so \\(7 × (−8) = −56\\) and \\(2 + (−56) = −54\\).",
        "remediation": "In 3x² only x is squared; in (3x)² the whole 3x is squared, so (3x)² = 9x². Work the power before the multiplying outside it."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Expanding and factorising",
    "question": "Which expression is equal to \\(4(3k − 2) − 5(k − 3)\\)?",
    "options": [
      {
        "text": "\\(7k − 23\\)",
        "correct": false,
        "feedback": "Chose \\(7k − 23\\). Expanded the first bracket correctly but took \\(−5 × (−3)\\) as \\(−15\\), keeping a negative, so \\(12k − 8 − 5k − 15 = 7k − 23\\); two negatives multiply to a positive: \\(−5 × (−3) = 15\\), so \\(12k − 8 − 5k + 15 = 7k + 7\\).",
        "misconceptionId": "G7-SIGN:r2-A"
      },
      {
        "text": "\\(14k\\)",
        "correct": false,
        "feedback": "Chose \\(14k\\). Expanded correctly to \\(7k + 7\\) but then added \\(7k\\) and \\(7\\) \\((7 + 7 = 14)\\) as if they were like terms; \\(7k\\) and \\(7\\) are unlike terms, so the answer stays \\(7k + 7\\).",
        "misconceptionId": "G7-LIKETERMS:r2-B"
      },
      {
        "text": "\\(7k + 13\\)",
        "correct": false,
        "feedback": "Chose \\(7k + 13\\). Multiplied only the first term of the first bracket \\((4 × 3k = 12k)\\) and left the \\(−2\\) alone, giving \\(12k − 2 − 5k + 15 = 7k + 13\\); the \\(−2\\) needs multiplying by \\(4\\) too: \\(4 × (−2) = −8\\).",
        "misconceptionId": "G7-PARTIAL:r2-C"
      },
      {
        "text": "\\(7k + 7\\)",
        "correct": true,
        "feedback": "Correct. \\(4(3k − 2) = 12k − 8\\) and \\(5(k − 3) = 5k − 15\\); subtracting gives \\(12k − 8 − 5k + 15 = 7k + 7\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for expanding two brackets and collecting like terms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:r2-A",
        "description": "Chose \\(7k − 23\\)",
        "rootCause": "Sign Error (Negative Numbers) — Expanded the first bracket correctly but took \\(−5 × (−3)\\) as \\(−15\\), keeping a negative, so \\(12k − 8 − 5k − 15 = 7k − 23\\); two negatives multiply to a positive: \\(−5 × (−3) = 15\\), so \\(12k − 8 − 5k + 15 = 7k + 7\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-LIKETERMS:r2-B",
        "description": "Chose \\(14k\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Expanded correctly to \\(7k + 7\\) but then added \\(7k\\) and \\(7\\) \\((7 + 7 = 14)\\) as if they were like terms; \\(7k\\) and \\(7\\) are unlike terms, so the answer stays \\(7k + 7\\).",
        "remediation": "Only like terms combine: same letters to the same powers. 4k + 9 stays as it is; a lone k counts as 1k."
      },
      {
        "misconceptionId": "G7-PARTIAL:r2-C",
        "description": "Chose \\(7k + 13\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied only the first term of the first bracket \\((4 × 3k = 12k)\\) and left the \\(−2\\) alone, giving \\(12k − 2 − 5k + 15 = 7k + 13\\); the \\(−2\\) needs multiplying by \\(4\\) too: \\(4 × (−2) = −8\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "question": "An isosceles triangle has equal sides \\(3y + 2\\) and base \\(y\\). Its perimeter?",
    "options": [
      {
        "text": "\\(8y + 4\\)",
        "correct": false,
        "feedback": "Chose \\(8y + 4\\). Doubled every side length, base included, so the base was counted twice, as in a rectangle. With \\(y = 1\\) that is \\(5 + 5 + 1 + 1 = 12\\), not \\(11\\).",
        "misconceptionId": "G7-PERIMEXPR:r3-A"
      },
      {
        "text": "\\(9y + 6\\)",
        "correct": false,
        "feedback": "Chose \\(9y + 6\\). Took all three sides as \\(3y + 2\\), writing \\(3(3y + 2)\\), though the base is \\(y\\) alone. With \\(y = 1\\) that gives \\(3 × 5 = 15\\), but the sides \\(5\\), \\(5\\) and \\(1\\) total \\(11\\).",
        "misconceptionId": "G7-PERIMEXPR:r3-B"
      },
      {
        "text": "\\(7y + 4\\)",
        "correct": true,
        "feedback": "Correct. Two equal sides and one base: \\(2(3y + 2) + y = 6y + 4 + y = 7y + 4\\). With \\(y = 1\\) the sides are \\(5\\), \\(5\\), \\(1\\), and \\(5 + 5 + 1 = 11 = 7 + 4\\)."
      },
      {
        "text": "\\(4y + 2\\)",
        "correct": false,
        "feedback": "Chose \\(4y + 2\\). Counted one equal side and the base, \\((3y + 2) + y\\), leaving the other equal side out. With \\(y = 1\\) the sides are \\(5\\), \\(5\\) and \\(1\\), which total \\(11\\), not \\(4 + 2 = 6\\).",
        "misconceptionId": "G7-PERIMEXPR:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a perimeter written as an expression.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERIMEXPR:r3-A",
        "description": "Chose \\(8y + 4\\)",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Doubled every side length, base included, so the base was counted twice, as in a rectangle.",
        "remediation": "With \\(y = 1\\) that is \\(5 + 5 + 1 + 1 = 12\\), not \\(11\\)."
      },
      {
        "misconceptionId": "G7-PERIMEXPR:r3-B",
        "description": "Chose \\(9y + 6\\)",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Took all three sides as \\(3y + 2\\), writing \\(3(3y + 2)\\), though the base is \\(y\\) alone.",
        "remediation": "With \\(y = 1\\) that gives \\(3 × 5 = 15\\), but the sides \\(5\\), \\(5\\) and \\(1\\) total \\(11\\)."
      },
      {
        "misconceptionId": "G7-PERIMEXPR:r3-D",
        "description": "Chose \\(4y + 2\\)",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Counted one equal side and the base, \\((3y + 2) + y\\), leaving the other equal side out.",
        "remediation": "With \\(y = 1\\) the sides are \\(5\\), \\(5\\) and \\(1\\), which total \\(11\\), not \\(4 + 2 = 6\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Formulae",
    "question": "A walker's distance is \\(d = 30n + 120\\) metres. How many minutes give \\(6720\\) metres?",
    "options": [
      {
        "text": "\\(220\\) minutes",
        "correct": true,
        "feedback": "Correct. Subtract the \\(120\\) first: \\(6720 − 120 = 6600\\), then divide by \\(30\\): \\(6600 ÷ 30 = 220\\)."
      },
      {
        "text": "\\(104\\) minutes",
        "correct": false,
        "feedback": "Chose \\(104\\) minutes. Divided \\(6720\\) by \\(30\\) first \\((6720 ÷ 30 = 224)\\) and then took off \\(120\\) \\((224 − 120 = 104)\\), but the \\(120\\) has to come off before dividing.",
        "misconceptionId": "G7-REARRANGE:r4-B"
      },
      {
        "text": "\\(228\\) minutes",
        "correct": false,
        "feedback": "Chose \\(228\\) minutes. Added \\(120\\) to \\(6720\\) instead of subtracting it \\((6720 + 120 = 6840)\\) and divided by \\(30\\) \\((6840 ÷ 30 = 228)\\).",
        "misconceptionId": "G7-OPSWAP:r4-C"
      },
      {
        "text": "\\(6600\\) minutes",
        "correct": false,
        "feedback": "Chose \\(6600\\) minutes. Subtracted \\(120\\) from \\(6720\\) \\((6720 − 120 = 6600)\\) and stopped, without dividing by the \\(30\\) metres walked each minute.",
        "misconceptionId": "G7-SOLVEEND:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a side from the perimeter formula.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REARRANGE:r4-B",
        "description": "Chose \\(104\\) minutes",
        "rootCause": "Inverse Operations Applied in Wrong Order — Divided \\(6720\\) by \\(30\\) first \\((6720 ÷ 30 = 224)\\) and then took off \\(120\\) \\((224 − 120 = 104)\\), but the \\(120\\) has to come off before dividing.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-OPSWAP:r4-C",
        "description": "Chose \\(228\\) minutes",
        "rootCause": "Wrong Operation Substituted — Added \\(120\\) to \\(6720\\) instead of subtracting it \\((6720 + 120 = 6840)\\) and divided by \\(30\\) \\((6840 ÷ 30 = 228)\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SOLVEEND:r4-D",
        "description": "Chose \\(6600\\) minutes",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Subtracted \\(120\\) from \\(6720\\) \\((6720 − 120 = 6600)\\) and stopped, without dividing by the \\(30\\) metres walked each minute.",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "question": "Simplify \\((7y − 2) − (2y − 6)\\).",
    "options": [
      {
        "text": "\\(5y − 8\\)",
        "correct": false,
        "feedback": "Chose \\(5y − 8\\). Changed the sign of \\(2y\\) but left \\(−6\\) as it was, so the bracket became \\(−2y − 6\\). The minus changes every term: \\(−(2y − 6) = −2y + 6\\), so \\(7y − 2 − 2y + 6 = 5y + 4\\).",
        "misconceptionId": "G7-SIGN:r5-A"
      },
      {
        "text": "\\(5y + 4\\)",
        "correct": true,
        "feedback": "Correct. The minus changes every sign: \\(−(2y − 6) = −2y + 6\\). Then \\(7y − 2y = 5y\\) and \\(−2 + 6 = 4\\), so \\(5y + 4\\)."
      },
      {
        "text": "\\(9y + 4\\)",
        "correct": false,
        "feedback": "Chose \\(9y + 4\\). Added \\(7y\\) and \\(2y\\) \\((7 + 2 = 9)\\) instead of taking \\(2y\\) away. The \\(y\\) terms are \\(7y − 2y = 5y\\), so \\(5y + 4\\).",
        "misconceptionId": "G7-WRONGOP:r5-C"
      },
      {
        "text": "\\(5y + 8\\)",
        "correct": false,
        "feedback": "Chose \\(5y + 8\\). Added \\(2\\) and \\(6\\) \\((2 + 6 = 8)\\) after dropping the sign on \\(−2\\), so the number lost its minus. The numbers are \\(−2 + 6 = 4\\), so \\(5y + 4\\).",
        "misconceptionId": "G7-SIGN:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for subtracting a bracket from an expression.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:r5-A",
        "description": "Chose \\(5y − 8\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changed the sign of \\(2y\\) but left \\(−6\\) as it was, so the bracket became \\(−2y − 6\\).",
        "remediation": "The minus changes every term: \\(−(2y − 6) = −2y + 6\\), so \\(7y − 2 − 2y + 6 = 5y + 4\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:r5-C",
        "description": "Chose \\(9y + 4\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(7y\\) and \\(2y\\) \\((7 + 2 = 9)\\) instead of taking \\(2y\\) away.",
        "remediation": "The \\(y\\) terms are \\(7y − 2y = 5y\\), so \\(5y + 4\\)."
      },
      {
        "misconceptionId": "G7-SIGN:r5-D",
        "description": "Chose \\(5y + 8\\)",
        "rootCause": "Sign Error (Negative Numbers) — Added \\(2\\) and \\(6\\) \\((2 + 6 = 8)\\) after dropping the sign on \\(−2\\), so the number lost its minus.",
        "remediation": "The numbers are \\(−2 + 6 = 4\\), so \\(5y + 4\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "question": "Solve \\(4p + 11 = 6p + 5\\).",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": true,
        "feedback": "Correct. Take \\(4p\\) from both sides: \\(11 = 2p + 5\\); take \\(5\\): \\(6 = 2p\\); divide by \\(2\\): \\(p = 6 ÷ 2 = 3\\)."
      },
      {
        "text": "\\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\). Took \\(11\\) from \\(5\\), \\(5 − 11 = −6\\), the wrong way round, and halved it, \\(−6 ÷ 2 = −3\\); the larger constant comes first, \\(11 − 5 = 6\\), and \\(6 ÷ 2 = 3\\).",
        "misconceptionId": "G7-PERIMEXPR:r6-B"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Collected to \\(6 = 2p\\) and stopped, giving the value of \\(2p\\) as \\(p\\); one more step divides by \\(2\\), \\(6 ÷ 2 = 3\\).",
        "misconceptionId": "G7-SOLVEEND:r6-C"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Added the two constants, \\(11 + 5 = 16\\), instead of subtracting them, then halved, \\(16 ÷ 2 = 8\\); the \\(5\\) moves across by being taken away, \\(11 − 5 = 6\\), and \\(6 ÷ 2 = 3\\).",
        "misconceptionId": "G7-OPSWAP:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving with the unknown on both sides.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERIMEXPR:r6-B",
        "description": "Chose \\(−3\\)",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Took \\(11\\) from \\(5\\), \\(5 − 11 = −6\\), the wrong way round, and halved it, \\(−6 ÷ 2 = −3\\); the larger constant comes first, \\(11 − 5 = 6\\), and \\(6 ÷ 2 = 3\\).",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      },
      {
        "misconceptionId": "G7-SOLVEEND:r6-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Collected to \\(6 = 2p\\) and stopped, giving the value of \\(2p\\) as \\(p\\); one more step divides by \\(2\\), \\(6 ÷ 2 = 3\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G7-OPSWAP:r6-D",
        "description": "Chose \\(8\\)",
        "rootCause": "Wrong Operation Substituted — Added the two constants, \\(11 + 5 = 16\\), instead of subtracting them, then halved, \\(16 ÷ 2 = 8\\); the \\(5\\) moves across by being taken away, \\(11 − 5 = 6\\), and \\(6 ÷ 2 = 3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Letters, terms and substitution",
    "question": "Which term is not like \\(4xy\\)?",
    "options": [
      {
        "text": "\\(7yx\\)",
        "correct": false,
        "feedback": "Chose \\(7yx\\). Read \\(yx\\) as a different term because the letters are in another order; but \\(y × x = x × y\\), so \\(7yx\\) has the same letters as \\(4xy\\) and is like it.",
        "misconceptionId": "G7-LIKETERMS:r7-A"
      },
      {
        "text": "\\(xy\\)",
        "correct": false,
        "feedback": "Chose \\(xy\\). Thought a term with no number in front cannot match \\(4xy\\); but \\(xy\\) means \\(1xy\\), which has the same letters as \\(4xy\\), so it is like it.",
        "misconceptionId": "G7-LIKETERMS:r7-B"
      },
      {
        "text": "\\(−5xy\\)",
        "correct": false,
        "feedback": "Chose \\(−5xy\\). Took the minus sign as making it a different kind of term; the sign belongs to the number, and \\(−5xy\\) has the same letters as \\(4xy\\), so it is like it.",
        "misconceptionId": "G7-SIGN:r7-C"
      },
      {
        "text": "\\(6x^{2}y\\)",
        "correct": true,
        "feedback": "Correct. \\(6x^{2}y\\) has \\(x\\) twice and \\(y\\) once, but \\(4xy\\) has \\(x\\) once and \\(y\\) once, so the letters differ."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for recognising like terms with several letters.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LIKETERMS:r7-A",
        "description": "Chose \\(7yx\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Read \\(yx\\) as a different term because the letters are in another order; but \\(y × x = x × y\\), so \\(7yx\\) has the same letters as \\(4xy\\) and is like it.",
        "remediation": "Only like terms combine: same letters to the same powers. 4k + 9 stays as it is; a lone k counts as 1k."
      },
      {
        "misconceptionId": "G7-LIKETERMS:r7-B",
        "description": "Chose \\(xy\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Thought a term with no number in front cannot match \\(4xy\\); but \\(xy\\) means \\(1xy\\), which has the same letters as \\(4xy\\), so it is like it.",
        "remediation": "Only like terms combine: same letters to the same powers. 4k + 9 stays as it is; a lone k counts as 1k."
      },
      {
        "misconceptionId": "G7-SIGN:r7-C",
        "description": "Chose \\(−5xy\\)",
        "rootCause": "Sign Error (Negative Numbers) — Took the minus sign as making it a different kind of term; the sign belongs to the number, and \\(−5xy\\) has the same letters as \\(4xy\\), so it is like it.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Expanding and factorising",
    "question": "Which expression goes in the bracket? \\(54q − 36q^{2} = 18q(\\square)\\)",
    "options": [
      {
        "text": "\\(3 + 2q\\)",
        "correct": false,
        "feedback": "Chose \\(3 + 2q\\). Divided both terms by \\(18q\\) (\\(54q ÷ 18q = 3\\) and \\(36q^{2} ÷ 18q = 2q\\)) but changed the minus to a plus; the sign stays: \\(3 − 2q\\).",
        "misconceptionId": "G7-SIGN:r8-A"
      },
      {
        "text": "\\(2q − 3\\)",
        "correct": false,
        "feedback": "Chose \\(2q − 3\\). Divided both terms by \\(18q\\) correctly (\\(54q ÷ 18q = 3\\) and \\(36q^{2} ÷ 18q = 2q\\)) but wrote the results in the wrong order; the first term gives \\(3\\), so the bracket starts \\(3 − 2q\\).",
        "misconceptionId": "G7-OTHER:r8-B"
      },
      {
        "text": "\\(3 − 2q\\)",
        "correct": true,
        "feedback": "Correct. Divide each term by \\(18q\\): \\(54q ÷ 18q = 3\\) and \\(36q^{2} ÷ 18q = 2q\\), so \\(3 − 2q\\); check: \\(18q × 3 = 54q\\) and \\(18q × 2q = 36q^{2}\\)."
      },
      {
        "text": "\\(3q − 2q^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(3q − 2q^{2}\\). Divided both terms by \\(18\\) only (\\(54q ÷ 18 = 3q\\) and \\(36q^{2} ÷ 18 = 2q^{2}\\)) instead of by \\(18q\\); dividing by \\(18q\\) gives \\(3\\) and \\(2q\\), so \\(3 − 2q\\).",
        "misconceptionId": "G7-INCOMPLETE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the missing factor of a bracket.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:r8-A",
        "description": "Chose \\(3 + 2q\\)",
        "rootCause": "Sign Error (Negative Numbers) — Divided both terms by \\(18q\\) (\\(54q ÷ 18q = 3\\) and \\(36q^{2} ÷ 18q = 2q\\)) but changed the minus to a plus; the sign stays: \\(3 − 2q\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-OTHER:r8-B",
        "description": "Chose \\(2q − 3\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Divided both terms by \\(18q\\) correctly (\\(54q ÷ 18q = 3\\) and \\(36q^{2} ÷ 18q = 2q\\)) but wrote the results in the wrong order; the first term gives \\(3\\), so the bracket starts \\(3 − 2q\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r8-D",
        "description": "Chose \\(3q − 2q^{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided both terms by \\(18\\) only (\\(54q ÷ 18 = 3q\\) and \\(36q^{2} ÷ 18 = 2q^{2}\\)) instead of by \\(18q\\); dividing by \\(18q\\) gives \\(3\\) and \\(2q\\), so \\(3 − 2q\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "question": "A packet holds \\(q\\) sweets. Which situation gives \\(5q − 8\\)?",
    "options": [
      {
        "text": "\\(5\\) packets, then \\(8\\) packets taken away",
        "correct": false,
        "feedback": "Chose \\(5\\) packets, then \\(8\\) packets taken away. Treated the \\(8\\) as a number of packets, so \\(5q − 8q\\). With \\(q = 10\\) that is \\(50 − 80 = −30\\), but the \\(8\\) counts sweets and \\(5q − 8 = 42\\).",
        "misconceptionId": "G7-WORDEXPR:r9-A"
      },
      {
        "text": "\\(5\\) packets and \\(8\\) more sweets",
        "correct": false,
        "feedback": "Chose \\(5\\) packets and \\(8\\) more sweets. Read the minus as adding, giving \\(5q + 8\\). With \\(q = 10\\) that is \\(5 × 10 + 8 = 58\\), but \\(5q − 8\\) is \\(5 × 10 − 8 = 42\\).",
        "misconceptionId": "G7-WORDEXPR:r9-B"
      },
      {
        "text": "\\(5\\) packets, each with \\(8\\) sweets fewer",
        "correct": false,
        "feedback": "Chose \\(5\\) packets, each with \\(8\\) sweets fewer. Took the \\(8\\) off every packet, \\(5(q − 8)\\), instead of off the total once. With \\(q = 10\\) that is \\(5 × (10 − 8) = 10\\), not \\(42\\).",
        "misconceptionId": "G7-SCOPE:r9-C"
      },
      {
        "text": "\\(5\\) packets, then \\(8\\) sweets eaten",
        "correct": true,
        "feedback": "Correct. \\(5q\\) is \\(5\\) packets of \\(q\\) sweets, and the \\(8\\) sweets are taken away at the end. With \\(q = 10\\) that is \\(5 × 10 − 8 = 42\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for saying what an expression with a minus means.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORDEXPR:r9-A",
        "description": "Chose \\(5\\) packets, then \\(8\\) packets taken away",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Treated the \\(8\\) as a number of packets, so \\(5q − 8q\\).",
        "remediation": "With \\(q = 10\\) that is \\(50 − 80 = −30\\), but the \\(8\\) counts sweets and \\(5q − 8 = 42\\)."
      },
      {
        "misconceptionId": "G7-WORDEXPR:r9-B",
        "description": "Chose \\(5\\) packets and \\(8\\) more sweets",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Read the minus as adding, giving \\(5q + 8\\).",
        "remediation": "With \\(q = 10\\) that is \\(5 × 10 + 8 = 58\\), but \\(5q − 8\\) is \\(5 × 10 − 8 = 42\\)."
      },
      {
        "misconceptionId": "G7-SCOPE:r9-C",
        "description": "Chose \\(5\\) packets, each with \\(8\\) sweets fewer",
        "rootCause": "Bracket Scope Misjudged (What the Bracket Covers) — Took the \\(8\\) off every packet, \\(5(q − 8)\\), instead of off the total once.",
        "remediation": "With \\(q = 10\\) that is \\(5 × (10 − 8) = 10\\), not \\(42\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Formulae",
    "question": "Ila has ₹ \\(500\\), spends ₹ \\(35\\) a day. After \\(n\\) days she has \\(v\\). Formula?",
    "options": [
      {
        "text": "\\(v = 35 − 500n\\)",
        "correct": false,
        "feedback": "Chose \\(v = 35 − 500n\\). Swapped the two amounts, so ₹ \\(500\\) is spent every day from a start of ₹ \\(35\\); the start is ₹ \\(500\\) and the daily spend is ₹ \\(35\\).",
        "misconceptionId": "G7-SWAP:r10-A"
      },
      {
        "text": "\\(v = 500 − 35 − n\\)",
        "correct": false,
        "feedback": "Chose \\(v = 500 − 35 − n\\). Took \\(35\\) off once and then took off the number of days as a separate amount; the \\(35\\) is spent every day, so it is multiplied by the days.",
        "misconceptionId": "G7-OTHER:r10-B"
      },
      {
        "text": "\\(v = 500 − 35n\\)",
        "correct": true,
        "feedback": "Correct. Each day takes away \\(35\\), so \\(35n\\) is spent over the days and the rest is \\(v = 500 − 35n\\)."
      },
      {
        "text": "\\(v = 500 + 35n\\)",
        "correct": false,
        "feedback": "Chose \\(v = 500 + 35n\\). Added the spending to the start instead of subtracting it; spending reduces the money, so it comes off the \\(500\\).",
        "misconceptionId": "G7-OPSWAP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a formula from a rule in words.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SWAP:r10-A",
        "description": "Chose \\(v = 35 − 500n\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two amounts, so ₹ \\(500\\) is spent every day from a start of ₹ \\(35\\); the start is ₹ \\(500\\) and the daily spend is ₹ \\(35\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G7-OTHER:r10-B",
        "description": "Chose \\(v = 500 − 35 − n\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Took \\(35\\) off once and then took off the number of days as a separate amount; the \\(35\\) is spent every day, so it is multiplied by the days.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OPSWAP:r10-D",
        "description": "Chose \\(v = 500 + 35n\\)",
        "rootCause": "Wrong Operation Substituted — Added the spending to the start instead of subtracting it; spending reduces the money, so it comes off the \\(500\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "question": "Simplify \\((5q)^{2} ÷ 5\\).",
    "options": [
      {
        "text": "\\(q\\)",
        "correct": false,
        "feedback": "Chose \\(q\\). Ignored the square and divided \\(5q\\) by \\(5\\) to get \\(q\\). The square comes first: \\((5q)^{2} = 25q^{2}\\), and \\(25q^{2} ÷ 5 = 5q^{2}\\).",
        "misconceptionId": "G7-INCOMPLETE:r11-A"
      },
      {
        "text": "\\(5q^{2}\\)",
        "correct": true,
        "feedback": "Correct. \\((5q)^{2} = 5q × 5q = 25q^{2}\\), and \\(25q^{2} ÷ 5 = 5q^{2}\\)."
      },
      {
        "text": "\\(25q^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(25q^{2}\\). Squared \\(5q\\) correctly to \\(25q^{2}\\) but never divided by \\(5\\). The division by \\(5\\) still has to be done: \\(25q^{2} ÷ 5 = 5q^{2}\\).",
        "misconceptionId": "G7-SQUAREBR:r11-C"
      },
      {
        "text": "\\(5q\\)",
        "correct": false,
        "feedback": "Chose \\(5q\\). Worked out \\(5 × 5 = 25\\) for the number alone and left the letter unsquared, then divided: \\(25q ÷ 5 = 5q\\). The bracket squares both parts: \\((5q)^{2} = 25q^{2}\\), and \\(25q^{2} ÷ 5 = 5q^{2}\\).",
        "misconceptionId": "G7-SQUAREBR:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for squaring a term and then dividing.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r11-A",
        "description": "Chose \\(q\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ignored the square and divided \\(5q\\) by \\(5\\) to get \\(q\\).",
        "remediation": "The square comes first: \\((5q)^{2} = 25q^{2}\\), and \\(25q^{2} ÷ 5 = 5q^{2}\\)."
      },
      {
        "misconceptionId": "G7-SQUAREBR:r11-C",
        "description": "Chose \\(25q^{2}\\)",
        "rootCause": "Square of a Product Confused (3x Squared and (3x) Squared) — Squared \\(5q\\) correctly to \\(25q^{2}\\) but never divided by \\(5\\).",
        "remediation": "The division by \\(5\\) still has to be done: \\(25q^{2} ÷ 5 = 5q^{2}\\)."
      },
      {
        "misconceptionId": "G7-SQUAREBR:r11-D",
        "description": "Chose \\(5q\\)",
        "rootCause": "Square of a Product Confused (3x Squared and (3x) Squared) — Worked out \\(5 × 5 = 25\\) for the number alone and left the letter unsquared, then divided: \\(25q ÷ 5 = 5q\\).",
        "remediation": "The bracket squares both parts: \\((5q)^{2} = 25q^{2}\\), and \\(25q^{2} ÷ 5 = 5q^{2}\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "question": "Solve \\(7 = \\frac{n}{4} + 5\\).",
    "options": [
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. Subtract \\(5\\): \\(2 = \\frac{n}{4}\\), then multiply by \\(4\\): \\(n = 2 × 4 = 8\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Subtracted \\(5\\) from \\(7\\), \\(7 − 5 = 2\\), then added the \\(4\\) to undo the division, \\(2 + 4 = 6\\); \\(\\frac{n}{4}\\) is undone by multiplying, \\(2 × 4 = 8\\).",
        "misconceptionId": "G7-REARRANGE:r12-B"
      },
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). Added \\(5\\) to \\(7\\), \\(7 + 5 = 12\\), instead of taking it away, then multiplied by \\(4\\), \\(12 × 4 = 48\\); the added \\(5\\) comes off, \\(7 − 5 = 2\\), and \\(2 × 4 = 8\\).",
        "misconceptionId": "G7-OPSWAP:r12-C"
      },
      {
        "text": "\\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\). Subtracted \\(5\\) from \\(7\\), \\(7 − 5 = 2\\), then took the \\(4\\) away, \\(2 − 4 = −2\\); dividing by \\(4\\) is undone by multiplying, \\(2 × 4 = 8\\).",
        "misconceptionId": "G7-REARRANGE:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for an equation with a fractional coefficient.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REARRANGE:r12-B",
        "description": "Chose \\(6\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Subtracted \\(5\\) from \\(7\\), \\(7 − 5 = 2\\), then added the \\(4\\) to undo the division, \\(2 + 4 = 6\\); \\(\\frac{n}{4}\\) is undone by multiplying, \\(2 × 4 = 8\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-OPSWAP:r12-C",
        "description": "Chose \\(48\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(5\\) to \\(7\\), \\(7 + 5 = 12\\), instead of taking it away, then multiplied by \\(4\\), \\(12 × 4 = 48\\); the added \\(5\\) comes off, \\(7 − 5 = 2\\), and \\(2 × 4 = 8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-REARRANGE:r12-D",
        "description": "Chose \\(−2\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Subtracted \\(5\\) from \\(7\\), \\(7 − 5 = 2\\), then took the \\(4\\) away, \\(2 − 4 = −2\\); dividing by \\(4\\) is undone by multiplying, \\(2 × 4 = 8\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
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
  title: "Algebraic Expressions and Equations — Advanced Core",
  subtitle: "Grade 7 · Level 2 · Advanced Core",
  description: "Letters, terms and substitution, writing expressions from words, collecting and simplifying, expanding and factorising, formulae and changing the subject, and solving equations and inequalities — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with larger numbers and questions that take two steps. It is untimed. Write your working on paper before you choose. In this chapter letters such as x, n and p stand in expressions, formulae and equations, and an inequality is written with &gt;, &lt;, ≥ or ≤. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
