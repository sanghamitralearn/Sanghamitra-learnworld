// Multiplication and Division — Grade 4, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch03-multiplication-division-level-1.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch3MultiplicationDivisionL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-3-multiplication-division";
const CHAPTER_NAME = "Multiplication and Division";
const LEVEL = 1;

const CLUSTER_NAMES = {
  "C1": "Facts and meaning",
  "C2": "Written multiplication",
  "C3": "Strategies and estimating",
  "C4": "Division",
  "C5": "Problems in context",
  "C6": "Mixed problems and reasoning"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "question": "A tea stall sets \\(5\\) cups on a tray. How many cups are on \\(7\\) trays?",
    "options": [
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Used the square fact beside it, \\(6 × 6 = 36\\) instead of \\(7 × 5 = 35\\).",
        "misconceptionId": "G4-SQUARE:w1-A"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). That adds the two numbers. \\(7 × 5 = 35\\).",
        "misconceptionId": "G4-WRONGOP:w1-B"
      },
      {
        "text": "\\(35\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 5 = 35\\)."
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Used the next fact up the table, \\(8 × 5 = 40\\) instead of \\(7 × 5 = 35\\).",
        "misconceptionId": "G4-MULTIPLES:w1-D"
      }
    ],
    "retryHint": "Say the table fact first; if a number carries zeros, put them back at the end.",
    "backward": "The multiplication tables up to \\(10\\), from earlier years.",
    "forward": "In Chapter 4 these tables become factors and multiples.",
    "misconceptions": [
      {
        "misconceptionId": "G4-SQUARE:w1-A",
        "description": "Chose \\(36\\)",
        "rootCause": "Square Number Confused — Used the square fact beside it, \\(6 × 6 = 36\\) instead of \\(7 × 5 = 35\\).",
        "remediation": "A square number is a number times itself, like 6 × 6 = 36; the two factors must be equal."
      },
      {
        "misconceptionId": "G4-WRONGOP:w1-B",
        "description": "Chose \\(12\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers.",
        "remediation": "\\(7 × 5 = 35\\)."
      },
      {
        "misconceptionId": "G4-MULTIPLES:w1-D",
        "description": "Chose \\(40\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Used the next fact up the table, \\(8 × 5 = 40\\) instead of \\(7 × 5 = 35\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Division",
    "question": "The picture shows \\(27\\) vadas being packed equally into \\(9\\) tiffin boxes. How many in each?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 674 184\" width=\"674\" height=\"184\" role=\"img\" aria-label=\"groups: a bag labelled 27 and 9 empty rings\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>groups: a bag labelled 27 and 9 empty rings</title>\n<rect width=\"674\" height=\"184\" rx=\"10\" fill=\"#fff4d6\"/>\n<path class=\"bag\" d=\"M 40 66.0 q 42.0 -26 84 0 l 12 66 q -60.0 22 -96 0 z\" fill=\"#f0a30a\" stroke=\"#1d2a3a\" stroke-width=\"2\"/>\n<text x=\"82.0\" y=\"102.0\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1d2a3a\">27</text>\n<ellipse class=\"ring\" cx=\"204\" cy=\"52\" rx=\"40\" ry=\"30\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2\"/>\n<ellipse class=\"ring\" cx=\"306\" cy=\"52\" rx=\"40\" ry=\"30\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2\"/>\n<ellipse class=\"ring\" cx=\"408\" cy=\"52\" rx=\"40\" ry=\"30\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2\"/>\n<ellipse class=\"ring\" cx=\"510\" cy=\"52\" rx=\"40\" ry=\"30\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2\"/>\n<ellipse class=\"ring\" cx=\"612\" cy=\"52\" rx=\"40\" ry=\"30\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2\"/>\n<ellipse class=\"ring\" cx=\"204\" cy=\"132\" rx=\"40\" ry=\"30\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2\"/>\n<ellipse class=\"ring\" cx=\"306\" cy=\"132\" rx=\"40\" ry=\"30\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2\"/>\n<ellipse class=\"ring\" cx=\"408\" cy=\"132\" rx=\"40\" ry=\"30\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2\"/>\n<ellipse class=\"ring\" cx=\"510\" cy=\"132\" rx=\"40\" ry=\"30\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). That subtracts the divisor once instead of dividing. \\(9 × 3 = 27\\), so \\(27 ÷ 9 = 3\\).",
        "misconceptionId": "G4-OPSWAP:w2-A"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). That gives the divisor itself back from the fact family. \\(9 × 3 = 27\\), so \\(27 ÷ 9 = 3\\).",
        "misconceptionId": "G4-FACTFAMILY:w2-B"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). That uses the fact one row off, so the answer is one off. \\(9 × 3 = 27\\), so \\(27 ÷ 9 = 3\\).",
        "misconceptionId": "G4-TABLES:w2-C"
      },
      {
        "text": "\\(3\\)",
        "correct": true,
        "feedback": "Correct. \\(9 × 3 = 27\\), so \\(27 ÷ 9 = 3\\)."
      }
    ],
    "retryHint": "Think of the multiplication fact that undoes the division.",
    "backward": "The multiplication tables up to \\(10\\), from earlier years.",
    "forward": "In Chapter 5 a division fact gives a part of a quantity.",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:w2-A",
        "description": "Chose \\(18\\)",
        "rootCause": "Wrong Operation Substituted — That subtracts the divisor once instead of dividing.",
        "remediation": "\\(9 × 3 = 27\\), so \\(27 ÷ 9 = 3\\)."
      },
      {
        "misconceptionId": "G4-FACTFAMILY:w2-B",
        "description": "Chose \\(9\\)",
        "rootCause": "Wrong Inverse Fact Used (Fact Family) — That gives the divisor itself back from the fact family.",
        "remediation": "\\(9 × 3 = 27\\), so \\(27 ÷ 9 = 3\\)."
      },
      {
        "misconceptionId": "G4-TABLES:w2-C",
        "description": "Chose \\(4\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That uses the fact one row off, so the answer is one off.",
        "remediation": "\\(9 × 3 = 27\\), so \\(27 ÷ 9 = 3\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "At the book fair a pen costs ₹ \\(8\\). Omar buys \\(62\\) pens, splitting \\(62\\) into tens and ones to multiply. What is the cost?",
    "options": [
      {
        "text": "₹ \\(482\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(482\\). That keeps one part whole instead of multiplying it, then puts the two together. \\(60 × 8 = 480\\) and \\(2 × 8 = 16\\); together \\(496\\).",
        "misconceptionId": "G4-OPSWAP:w3-A"
      },
      {
        "text": "₹ \\(486\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(486\\). Added the two parts but left the ten of \\(16\\) out, \\(480 + 6 = 486\\) instead of \\(480 + 16 = 496\\).",
        "misconceptionId": "G4-WRONGOP:w3-B"
      },
      {
        "text": "₹ \\(480\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(480\\). That leaves the ones part out of the split. \\(60 × 8 = 480\\) and \\(2 × 8 = 16\\); together \\(496\\).",
        "misconceptionId": "G4-SPLIT:w3-C"
      },
      {
        "text": "₹ \\(496\\)",
        "correct": true,
        "feedback": "Correct. \\(60 × 8 = 480\\) and \\(2 × 8 = 16\\); together \\(496\\)."
      }
    ],
    "retryHint": "Split the number into tens and ones, multiply each part, then add the parts.",
    "backward": "Breaking a number into hundreds, tens and ones, from earlier years.",
    "forward": "In Chapter 12 splitting by place is one of the steps you choose between.",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:w3-A",
        "description": "Chose ₹ \\(482\\)",
        "rootCause": "Wrong Operation Substituted — That keeps one part whole instead of multiplying it, then puts the two together.",
        "remediation": "\\(60 × 8 = 480\\) and \\(2 × 8 = 16\\); together \\(496\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:w3-B",
        "description": "Chose ₹ \\(486\\)",
        "rootCause": "Wrong Operation Substituted — Added the two parts but left the ten of \\(16\\) out, \\(480 + 6 = 486\\) instead of \\(480 + 16 = 496\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-SPLIT:w3-C",
        "description": "Chose ₹ \\(480\\)",
        "rootCause": "Partial Product Missed or Misplaced — That leaves the ones part out of the split.",
        "remediation": "\\(60 × 8 = 480\\) and \\(2 × 8 = 16\\); together \\(496\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "\\(20\\) students stand in rows of \\(5\\). Which sentence gives the number of rows?",
    "options": [
      {
        "text": "\\(20 × 5 = 100\\)",
        "correct": false,
        "feedback": "Chose \\(20 × 5 = 100\\). That is a sentence with the wrong operation for the story. Grouping divides the total by the size of one group.",
        "misconceptionId": "G4-WRONGOP:w4-A"
      },
      {
        "text": "\\(20 + 5 = 25\\)",
        "correct": false,
        "feedback": "Chose \\(20 + 5 = 25\\). That is an addition sentence made from the same numbers. Grouping divides the total by the size of one group.",
        "misconceptionId": "G4-WRONGOP:w4-B"
      },
      {
        "text": "\\(20 ÷ 5 = 4\\)",
        "correct": true,
        "feedback": "Correct. Grouping divides the total by the size of one group."
      },
      {
        "text": "\\(5 ÷ 20\\) = ?",
        "correct": false,
        "feedback": "Chose \\(5 ÷ 20\\) = ?. That is a division sentence with the numbers the wrong way round. Grouping divides the total by the size of one group.",
        "misconceptionId": "G4-ROUND:w4-D"
      }
    ],
    "retryHint": "Ask what the story does: collect equal groups, or split a total?",
    "backward": "Sharing and grouping small counts, from earlier years.",
    "forward": "In Chapter 12 these stories grow into problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:w4-A",
        "description": "Chose \\(20 × 5 = 100\\)",
        "rootCause": "Wrong Operation Substituted — That is a sentence with the wrong operation for the story.",
        "remediation": "Grouping divides the total by the size of one group."
      },
      {
        "misconceptionId": "G4-WRONGOP:w4-B",
        "description": "Chose \\(20 + 5 = 25\\)",
        "rootCause": "Wrong Operation Substituted — That is an addition sentence made from the same numbers.",
        "remediation": "Grouping divides the total by the size of one group."
      },
      {
        "misconceptionId": "G4-ROUND:w4-D",
        "description": "Chose \\(5 ÷ 20\\) = ?",
        "rootCause": "Rounding or Significant Figures Error — That is a division sentence with the numbers the wrong way round.",
        "remediation": "Grouping divides the total by the size of one group."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "question": "What is half of \\(66\\)?",
    "options": [
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). Rounded \\(66\\) up to \\(70\\) and halved that, \\(70 ÷ 2 = 35\\) instead of \\(66 ÷ 2 = 33\\).",
        "misconceptionId": "G4-ROUND:w5-A"
      },
      {
        "text": "\\(330\\)",
        "correct": false,
        "feedback": "Chose \\(330\\). Multiplied by \\(5\\) instead of halving, \\(66 × 5 = 330\\) instead of \\(66 ÷ 2 = 33\\).",
        "misconceptionId": "G4-OPSWAP:w5-B"
      },
      {
        "text": "\\(132\\)",
        "correct": false,
        "feedback": "Chose \\(132\\). Doubled \\(66\\) instead of halving it, \\(66 × 2 = 132\\). Half of \\(66\\) is \\(33\\).",
        "misconceptionId": "G4-OPSWAP:w5-C"
      },
      {
        "text": "\\(33\\)",
        "correct": true,
        "feedback": "Correct. Half of \\(66\\) is \\(33\\)."
      }
    ],
    "retryHint": "Double or halve place by place, and carry or regroup between places.",
    "backward": "Doubles and halves of small numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:w5-A",
        "description": "Chose \\(35\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(66\\) up to \\(70\\) and halved that, \\(70 ÷ 2 = 35\\) instead of \\(66 ÷ 2 = 33\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-OPSWAP:w5-B",
        "description": "Chose \\(330\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied by \\(5\\) instead of halving, \\(66 × 5 = 330\\) instead of \\(66 ÷ 2 = 33\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-OPSWAP:w5-C",
        "description": "Chose \\(132\\)",
        "rootCause": "Wrong Operation Substituted — Doubled \\(66\\) instead of halving it, \\(66 × 2 = 132\\).",
        "remediation": "Half of \\(66\\) is \\(33\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "Compare the products \\(3 × 9\\) and \\(8 × 8\\). Which is greater?",
    "options": [
      {
        "text": "\\(8 × 8\\) is greater: it makes \\(64\\) against \\(27\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × 9 = 27\\) and \\(8 × 8 = 64\\)."
      },
      {
        "text": "\\(3 × 9\\) is greater, because \\(9\\) is the biggest number there",
        "correct": false,
        "feedback": "Chose \\(3 × 9\\) is greater, because \\(9\\) is the biggest number there. That picks the side holding the single biggest number, without working out either product. \\(3 × 9 = 27\\) and \\(8 × 8 = 64\\).",
        "misconceptionId": "G4-INCOMPLETE:w6-B"
      },
      {
        "text": "\\(3 × 9\\) is greater: it makes \\(67\\)",
        "correct": false,
        "feedback": "Chose \\(3 × 9\\) is greater: it makes \\(67\\). That works out one side and guesses the other. \\(3 × 9 = 27\\) and \\(8 × 8 = 64\\).",
        "misconceptionId": "G4-ARITH:w6-C"
      },
      {
        "text": "The two products are equal",
        "correct": false,
        "feedback": "Chose \"The two products are equal\". That calls the two products equal after a slip in one of them. \\(3 × 9 = 27\\) and \\(8 × 8 = 64\\).",
        "misconceptionId": "G4-ARITH:w6-D"
      }
    ],
    "retryHint": "Work out or bound both products before you compare.",
    "backward": "Comparing and ordering numbers by place value, from Ch1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:w6-B",
        "description": "Chose \\(3 × 9\\) is greater, because \\(9\\) is the biggest number there",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That picks the side holding the single biggest number, without working out either product.",
        "remediation": "\\(3 × 9 = 27\\) and \\(8 × 8 = 64\\)."
      },
      {
        "misconceptionId": "G4-ARITH:w6-C",
        "description": "Chose \\(3 × 9\\) is greater: it makes \\(67\\)",
        "rootCause": "Computation Error — That works out one side and guesses the other.",
        "remediation": "\\(3 × 9 = 27\\) and \\(8 × 8 = 64\\)."
      },
      {
        "misconceptionId": "G4-ARITH:w6-D",
        "description": "Chose The two products are equal",
        "rootCause": "Computation Error — That calls the two products equal after a slip in one of them.",
        "remediation": "\\(3 × 9 = 27\\) and \\(8 × 8 = 64\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Division",
    "question": "\\(8 × 5 = 40\\) is written beside the farm rows. Use it to share \\(40\\) saplings into \\(8\\) equal rows.",
    "options": [
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). Added the divisor to the total instead of dividing by it, \\(40 + 8 = 48\\) instead of \\(40 ÷ 8 = 5\\).",
        "misconceptionId": "G4-OPSWAP:w7-A"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). That uses the fact one row off. \\(8 × 5 = 40\\) read backwards gives \\(40 ÷ 8 = 5\\).",
        "misconceptionId": "G4-TABLES:w7-B"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). That gives a number of the fact that the division does not ask for. \\(8 × 5 = 40\\) read backwards gives \\(40 ÷ 8 = 5\\).",
        "misconceptionId": "G4-FACTFAMILY:w7-C"
      },
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. \\(8 × 5 = 40\\) read backwards gives \\(40 ÷ 8 = 5\\)."
      }
    ],
    "retryHint": "The fact you are given has the answer in it: read it backwards.",
    "backward": "Checking an answer by the inverse, from Ch2.",
    "forward": "In Chapter 5 the inverse links sharing to parts of a quantity.",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:w7-A",
        "description": "Chose \\(48\\)",
        "rootCause": "Wrong Operation Substituted — Added the divisor to the total instead of dividing by it, \\(40 + 8 = 48\\) instead of \\(40 ÷ 8 = 5\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-TABLES:w7-B",
        "description": "Chose \\(6\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That uses the fact one row off.",
        "remediation": "\\(8 × 5 = 40\\) read backwards gives \\(40 ÷ 8 = 5\\)."
      },
      {
        "misconceptionId": "G4-FACTFAMILY:w7-C",
        "description": "Chose \\(8\\)",
        "rootCause": "Wrong Inverse Fact Used (Fact Family) — That gives a number of the fact that the division does not ask for.",
        "remediation": "\\(8 × 5 = 40\\) read backwards gives \\(40 ÷ 8 = 5\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "\\(48\\) pencils are shared equally among \\(8\\) children. Which number sentence finds the share of each child?",
    "options": [
      {
        "text": "\\(48 ÷ 6 = 8\\)",
        "correct": false,
        "feedback": "Chose \\(48 ÷ 6 = 8\\). Divided by the share instead of by the number of children, writing \\(48 ÷ 6 = 8\\) instead of \\(48 ÷ 8 = 6\\).",
        "misconceptionId": "G4-WRONGOP:w8-A"
      },
      {
        "text": "\\(48 × 8 = 384\\)",
        "correct": false,
        "feedback": "Chose \\(48 × 8 = 384\\). That is a sentence with the wrong operation for the story. Sharing divides the total by the number of shares.",
        "misconceptionId": "G4-WRONGOP:w8-B"
      },
      {
        "text": "\\(48 + 8 = 56\\)",
        "correct": false,
        "feedback": "Chose \\(48 + 8 = 56\\). That is an addition sentence made from the same numbers. Sharing divides the total by the number of shares.",
        "misconceptionId": "G4-WRONGOP:w8-C"
      },
      {
        "text": "\\(48 ÷ 8 = 6\\)",
        "correct": true,
        "feedback": "Correct. Sharing divides the total by the number of shares."
      }
    ],
    "retryHint": "If the story collects equal groups, multiply; if it splits a total, divide.",
    "backward": "Sharing and grouping small counts, from earlier years.",
    "forward": "In Chapter 12 these stories grow into problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:w8-A",
        "description": "Chose \\(48 ÷ 6 = 8\\)",
        "rootCause": "Wrong Operation Substituted — Divided by the share instead of by the number of children, writing \\(48 ÷ 6 = 8\\) instead of \\(48 ÷ 8 = 6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-WRONGOP:w8-B",
        "description": "Chose \\(48 × 8 = 384\\)",
        "rootCause": "Wrong Operation Substituted — That is a sentence with the wrong operation for the story.",
        "remediation": "Sharing divides the total by the number of shares."
      },
      {
        "misconceptionId": "G4-WRONGOP:w8-C",
        "description": "Chose \\(48 + 8 = 56\\)",
        "rootCause": "Wrong Operation Substituted — That is an addition sentence made from the same numbers.",
        "remediation": "Sharing divides the total by the number of shares."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C4",
    "clusterName": "Division",
    "question": "\\(36\\) pencils are packed equally into \\(3\\) packets. How many pencils go in each packet?",
    "options": [
      {
        "text": "\\(12\\)",
        "correct": true,
        "feedback": "Correct. \\(36 ÷ 3 = 12\\): divide place by place, carrying each leftover."
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Halved the ones instead of sharing them into \\(3\\), \\(30 ÷ 3 = 10\\) and \\(6 ÷ 2 = 3\\), giving \\(13\\) instead of \\(12\\).",
        "misconceptionId": "G4-WRONGOP:d1-B"
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). That counts one group too few at the last step. \\(36 ÷ 3 = 12\\): divide place by place, carrying each leftover.",
        "misconceptionId": "G4-STEPCOUNT:d1-C"
      },
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). That recalls one table fact wrongly at one step. \\(36 ÷ 3 = 12\\): divide place by place, carrying each leftover.",
        "misconceptionId": "G4-TABLES:d1-D"
      }
    ],
    "backward": "The multiplication tables up to \\(10\\), from earlier years.",
    "forward": "In Chapter 5 equal sharing leads to finding parts of quantities.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d1-B",
        "description": "Chose \\(13\\)",
        "rootCause": "Wrong Operation Substituted — Halved the ones instead of sharing them into \\(3\\), \\(30 ÷ 3 = 10\\) and \\(6 ÷ 2 = 3\\), giving \\(13\\) instead of \\(12\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d1-C",
        "description": "Chose \\(11\\)",
        "rootCause": "Counting Pattern Step Misapplied — That counts one group too few at the last step.",
        "remediation": "\\(36 ÷ 3 = 12\\): divide place by place, carrying each leftover."
      },
      {
        "misconceptionId": "G4-TABLES:d1-D",
        "description": "Chose \\(22\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That recalls one table fact wrongly at one step.",
        "remediation": "\\(36 ÷ 3 = 12\\): divide place by place, carrying each leftover."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "question": "A tea stall gets \\(9\\) boxes of \\(8\\) glasses. Count ten boxes, then take one box away: how many glasses?",
    "options": [
      {
        "text": "\\(64\\)",
        "correct": false,
        "feedback": "Chose \\(64\\). That applies the adjustment twice. \\(8 × 10 = 80\\), take away \\(8\\): \\(72\\).",
        "misconceptionId": "G4-NEARMULT:d2-A"
      },
      {
        "text": "\\(88\\)",
        "correct": false,
        "feedback": "Chose \\(88\\). That adds the adjustment where it is taken away. \\(8 × 10 = 80\\), take away \\(8\\): \\(72\\).",
        "misconceptionId": "G4-NEARMULT:d2-B"
      },
      {
        "text": "\\(72\\)",
        "correct": true,
        "feedback": "Correct. \\(8 × 10 = 80\\), take away \\(8\\): \\(72\\)."
      },
      {
        "text": "\\(79\\)",
        "correct": false,
        "feedback": "Chose \\(79\\). Took away one glass instead of one box of eight, \\(80 − 1 = 79\\) instead of \\(80 − 8 = 72\\).",
        "misconceptionId": "G4-WRONGOP:d2-D"
      }
    ],
    "backward": "Adding and subtracting near multiples of ten and a hundred, from Ch2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEARMULT:d2-A",
        "description": "Chose \\(64\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That applies the adjustment twice.",
        "remediation": "\\(8 × 10 = 80\\), take away \\(8\\): \\(72\\)."
      },
      {
        "misconceptionId": "G4-NEARMULT:d2-B",
        "description": "Chose \\(88\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That adds the adjustment where it is taken away.",
        "remediation": "\\(8 × 10 = 80\\), take away \\(8\\): \\(72\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d2-D",
        "description": "Chose \\(79\\)",
        "rootCause": "Wrong Operation Substituted — Took away one glass instead of one box of eight, \\(80 − 1 = 79\\) instead of \\(80 − 8 = 72\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "A bakery sells cake slices at ₹ \\(68\\) each. What do \\(8\\) slices cost?",
    "options": [
      {
        "text": "₹ \\(612\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(612\\). Multiplied by one slice too many, \\(9 × 68 = 612\\) instead of \\(8 × 68 = 544\\).",
        "misconceptionId": "G4-WRONGOP:d3-A"
      },
      {
        "text": "₹ \\(544\\)",
        "correct": true,
        "feedback": "Correct. \\(8 × 68 = 544\\)."
      },
      {
        "text": "₹ \\(76\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(76\\). That adds the two numbers of the story. \\(8 × 68 = 544\\).",
        "misconceptionId": "G4-WRONGOP:d3-C"
      },
      {
        "text": "₹ \\(552\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(552\\). That counts the groups right but puts one item too many in each group. \\(8 × 68 = 544\\).",
        "misconceptionId": "G4-COUNT:d3-D"
      }
    ],
    "backward": "Adding the same number again and again, from earlier years.",
    "forward": "In Chapter 12 these stories grow into problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d3-A",
        "description": "Chose ₹ \\(612\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied by one slice too many, \\(9 × 68 = 612\\) instead of \\(8 × 68 = 544\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-WRONGOP:d3-C",
        "description": "Chose ₹ \\(76\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers of the story.",
        "remediation": "\\(8 × 68 = 544\\)."
      },
      {
        "misconceptionId": "G4-COUNT:d3-D",
        "description": "Chose ₹ \\(552\\)",
        "rootCause": "Counting Off-By-One — That counts the groups right but puts one item too many in each group.",
        "remediation": "\\(8 × 68 = 544\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "What is \\(27 × 6\\)?",
    "options": [
      {
        "text": "\\(162\\)",
        "correct": true,
        "feedback": "Correct. \\(27 × 6 = 162\\), working right to left and carrying between columns."
      },
      {
        "text": "\\(33\\)",
        "correct": false,
        "feedback": "Chose \\(33\\). That adds the two numbers. \\(27 × 6 = 162\\), working right to left and carrying between columns.",
        "misconceptionId": "G4-WRONGOP:d4-B"
      },
      {
        "text": "\\(202\\)",
        "correct": false,
        "feedback": "Chose \\(202\\). That adds one carry twice. \\(27 × 6 = 162\\), working right to left and carrying between columns.",
        "misconceptionId": "G4-CARRY:d4-C"
      },
      {
        "text": "\\(122\\)",
        "correct": false,
        "feedback": "Chose \\(122\\). That leaves out a carry between columns. \\(27 × 6 = 162\\), working right to left and carrying between columns.",
        "misconceptionId": "G4-CARRY:d4-D"
      }
    ],
    "backward": "The multiplication tables up to \\(10\\), from earlier years.",
    "forward": "In Chapter 12 the column method sits inside problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d4-B",
        "description": "Chose \\(33\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers.",
        "remediation": "\\(27 × 6 = 162\\), working right to left and carrying between columns."
      },
      {
        "misconceptionId": "G4-CARRY:d4-C",
        "description": "Chose \\(202\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That adds one carry twice.",
        "remediation": "\\(27 × 6 = 162\\), working right to left and carrying between columns."
      },
      {
        "misconceptionId": "G4-CARRY:d4-D",
        "description": "Chose \\(122\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That leaves out a carry between columns.",
        "remediation": "\\(27 × 6 = 162\\), working right to left and carrying between columns."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "question": "A school fete has \\(6\\) stalls with \\(8\\) flags on each, counted as \\(8 + 8 + 8 + 8 + 8 + 8\\). How many flags are there?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 356 194\" width=\"356\" height=\"194\" role=\"img\" aria-label=\"groups: 6 rings each labelled 8\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>groups: 6 rings each labelled 8</title>\n<rect width=\"356\" height=\"194\" rx=\"10\" fill=\"#fff4d6\"/>\n<ellipse class=\"ring\" cx=\"66\" cy=\"54\" rx=\"44\" ry=\"32\" fill=\"#fbd27a\" stroke=\"#1d2a3a\" stroke-width=\"2\"/>\n<text x=\"66\" y=\"62\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<ellipse class=\"ring\" cx=\"178\" cy=\"54\" rx=\"44\" ry=\"32\" fill=\"#fbd27a\" stroke=\"#1d2a3a\" stroke-width=\"2\"/>\n<text x=\"178\" y=\"62\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<ellipse class=\"ring\" cx=\"290\" cy=\"54\" rx=\"44\" ry=\"32\" fill=\"#fbd27a\" stroke=\"#1d2a3a\" stroke-width=\"2\"/>\n<text x=\"290\" y=\"62\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<ellipse class=\"ring\" cx=\"66\" cy=\"140\" rx=\"44\" ry=\"32\" fill=\"#fbd27a\" stroke=\"#1d2a3a\" stroke-width=\"2\"/>\n<text x=\"66\" y=\"148\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<ellipse class=\"ring\" cx=\"178\" cy=\"140\" rx=\"44\" ry=\"32\" fill=\"#fbd27a\" stroke=\"#1d2a3a\" stroke-width=\"2\"/>\n<text x=\"178\" y=\"148\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<ellipse class=\"ring\" cx=\"290\" cy=\"140\" rx=\"44\" ry=\"32\" fill=\"#fbd27a\" stroke=\"#1d2a3a\" stroke-width=\"2\"/>\n<text x=\"290\" y=\"148\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(56\\)",
        "correct": false,
        "feedback": "Chose \\(56\\). That counts one of the equal addends twice over. \\(6\\) groups of \\(8\\) make \\(6 × 8 = 48\\).",
        "misconceptionId": "G4-DOUBLE:d5-A"
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). That adds the two numbers of the sentence. \\(6\\) groups of \\(8\\) make \\(6 × 8 = 48\\).",
        "misconceptionId": "G4-WRONGOP:d5-B"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Multiplied by one fewer than the number of terms, \\(5 × 8 = 40\\) instead of \\(6 × 8 = 48\\).",
        "misconceptionId": "G4-WRONGOP:d5-C"
      },
      {
        "text": "\\(48\\)",
        "correct": true,
        "feedback": "Correct. \\(6\\) groups of \\(8\\) make \\(6 × 8 = 48\\)."
      }
    ],
    "backward": "Adding the same number again and again, from earlier years.",
    "forward": "In Chapter 4 these tables lead to factors and multiples.",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOUBLE:d5-A",
        "description": "Chose \\(56\\)",
        "rootCause": "Number Counted Twice or Left Out — That counts one of the equal addends twice over.",
        "remediation": "\\(6\\) groups of \\(8\\) make \\(6 × 8 = 48\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d5-B",
        "description": "Chose \\(14\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers of the sentence.",
        "remediation": "\\(6\\) groups of \\(8\\) make \\(6 × 8 = 48\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d5-C",
        "description": "Chose \\(40\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied by one fewer than the number of terms, \\(5 × 8 = 40\\) instead of \\(6 × 8 = 48\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "From the fact \\(3 × 7 = 21\\), which division sentence is true?",
    "options": [
      {
        "text": "\\(3 + 7 = 10\\)",
        "correct": false,
        "feedback": "Chose \\(3 + 7 = 10\\). That is an addition sentence made from the same numbers. The family of \\(3\\), \\(7\\) and \\(21\\): \\(3 × 7 = 21\\), \\(21 ÷ 3 = 7\\), \\(21 ÷ 7 = 3\\).",
        "misconceptionId": "G4-FACTFAMILY:d6-A"
      },
      {
        "text": "\\(21 ÷ 3 = 7\\)",
        "correct": true,
        "feedback": "Correct. The family of \\(3\\), \\(7\\) and \\(21\\): \\(3 × 7 = 21\\), \\(21 ÷ 3 = 7\\), \\(21 ÷ 7 = 3\\)."
      },
      {
        "text": "\\(21 ÷ 3 = 8\\)",
        "correct": false,
        "feedback": "Chose \\(21 ÷ 3 = 8\\). That is a sentence with the right numbers that is not true. The family of \\(3\\), \\(7\\) and \\(21\\): \\(3 × 7 = 21\\), \\(21 ÷ 3 = 7\\), \\(21 ÷ 7 = 3\\).",
        "misconceptionId": "G4-FACTFAMILY:d6-C"
      },
      {
        "text": "\\(3 ÷ 21 = 7\\)",
        "correct": false,
        "feedback": "Chose \\(3 ÷ 21 = 7\\). That is a sentence that puts the product where a factor belongs. The family of \\(3\\), \\(7\\) and \\(21\\): \\(3 × 7 = 21\\), \\(21 ÷ 3 = 7\\), \\(21 ÷ 7 = 3\\).",
        "misconceptionId": "G4-FACTFAMILY:d6-D"
      }
    ],
    "backward": "Fact families for addition and subtraction, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FACTFAMILY:d6-A",
        "description": "Chose \\(3 + 7 = 10\\)",
        "rootCause": "Wrong Inverse Fact Used (Fact Family) — That is an addition sentence made from the same numbers.",
        "remediation": "The family of \\(3\\), \\(7\\) and \\(21\\): \\(3 × 7 = 21\\), \\(21 ÷ 3 = 7\\), \\(21 ÷ 7 = 3\\)."
      },
      {
        "misconceptionId": "G4-FACTFAMILY:d6-C",
        "description": "Chose \\(21 ÷ 3 = 8\\)",
        "rootCause": "Wrong Inverse Fact Used (Fact Family) — That is a sentence with the right numbers that is not true.",
        "remediation": "The family of \\(3\\), \\(7\\) and \\(21\\): \\(3 × 7 = 21\\), \\(21 ÷ 3 = 7\\), \\(21 ÷ 7 = 3\\)."
      },
      {
        "misconceptionId": "G4-FACTFAMILY:d6-D",
        "description": "Chose \\(3 ÷ 21 = 7\\)",
        "rootCause": "Wrong Inverse Fact Used (Fact Family) — That is a sentence that puts the product where a factor belongs.",
        "remediation": "The family of \\(3\\), \\(7\\) and \\(21\\): \\(3 × 7 = 21\\), \\(21 ÷ 3 = 7\\), \\(21 ÷ 7 = 3\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "\\(5\\)□ × \\(8 = 456\\). Which digit was rubbed out?",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": true,
        "feedback": "Correct. \\(57 × 8 = 456\\), so the hidden digit is \\(7\\)."
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). That counts the carry as one where the column needs none, so the digit is one out. \\(57 × 8 = 456\\), so the hidden digit is \\(7\\).",
        "misconceptionId": "G4-CARRY:d7-B"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). That counts a carry of two where the column needs none, so the digit is two out. \\(57 × 8 = 456\\), so the hidden digit is \\(7\\).",
        "misconceptionId": "G4-CARRY:d7-C"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Copied the ones digit of the product, reading \\(6\\) from \\(456\\) instead of finding the digit whose product ends in \\(6\\). \\(7 × 8 = 56\\), so \\(57 × 8 = 456\\).",
        "misconceptionId": "G4-NEGATIVE:d7-D"
      }
    ],
    "backward": "Finding a missing digit in a written sum, from Ch2.",
    "forward": "In Chapter 12 the column method is used inside problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:d7-B",
        "description": "Chose \\(8\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That counts the carry as one where the column needs none, so the digit is one out.",
        "remediation": "\\(57 × 8 = 456\\), so the hidden digit is \\(7\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d7-C",
        "description": "Chose \\(9\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That counts a carry of two where the column needs none, so the digit is two out.",
        "remediation": "\\(57 × 8 = 456\\), so the hidden digit is \\(7\\)."
      },
      {
        "misconceptionId": "G4-NEGATIVE:d7-D",
        "description": "Chose \\(6\\)",
        "rootCause": "Negative Number Error (Temperature) — Copied the ones digit of the product, reading \\(6\\) from \\(456\\) instead of finding the digit whose product ends in \\(6\\).",
        "remediation": "\\(7 × 8 = 56\\), so \\(57 × 8 = 456\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "\\(5 × 6 = 30\\). Which division sentence belongs to the same fact family?",
    "options": [
      {
        "text": "\\(30 ÷ 5 = 6\\)",
        "correct": true,
        "feedback": "Correct. The family of \\(5\\), \\(6\\) and \\(30\\): \\(5 × 6 = 30\\), \\(30 ÷ 5 = 6\\), \\(30 ÷ 6 = 5\\)."
      },
      {
        "text": "\\(5 ÷ 30 = 6\\)",
        "correct": false,
        "feedback": "Chose \\(5 ÷ 30 = 6\\). That is a sentence that puts the product where a factor belongs. The family of \\(5\\), \\(6\\) and \\(30\\): \\(5 × 6 = 30\\), \\(30 ÷ 5 = 6\\), \\(30 ÷ 6 = 5\\).",
        "misconceptionId": "G4-FACTFAMILY:d8-B"
      },
      {
        "text": "\\(30 ÷ 5 = 7\\)",
        "correct": false,
        "feedback": "Chose \\(30 ÷ 5 = 7\\). That is a sentence with the right numbers that is not true. The family of \\(5\\), \\(6\\) and \\(30\\): \\(5 × 6 = 30\\), \\(30 ÷ 5 = 6\\), \\(30 ÷ 6 = 5\\).",
        "misconceptionId": "G4-FACTFAMILY:d8-C"
      },
      {
        "text": "\\(5 + 6 = 11\\)",
        "correct": false,
        "feedback": "Chose \\(5 + 6 = 11\\). That is an addition sentence made from the same numbers. The family of \\(5\\), \\(6\\) and \\(30\\): \\(5 × 6 = 30\\), \\(30 ÷ 5 = 6\\), \\(30 ÷ 6 = 5\\).",
        "misconceptionId": "G4-FACTFAMILY:d8-D"
      }
    ],
    "backward": "Fact families for addition and subtraction, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FACTFAMILY:d8-B",
        "description": "Chose \\(5 ÷ 30 = 6\\)",
        "rootCause": "Wrong Inverse Fact Used (Fact Family) — That is a sentence that puts the product where a factor belongs.",
        "remediation": "The family of \\(5\\), \\(6\\) and \\(30\\): \\(5 × 6 = 30\\), \\(30 ÷ 5 = 6\\), \\(30 ÷ 6 = 5\\)."
      },
      {
        "misconceptionId": "G4-FACTFAMILY:d8-C",
        "description": "Chose \\(30 ÷ 5 = 7\\)",
        "rootCause": "Wrong Inverse Fact Used (Fact Family) — That is a sentence with the right numbers that is not true.",
        "remediation": "The family of \\(5\\), \\(6\\) and \\(30\\): \\(5 × 6 = 30\\), \\(30 ÷ 5 = 6\\), \\(30 ÷ 6 = 5\\)."
      },
      {
        "misconceptionId": "G4-FACTFAMILY:d8-D",
        "description": "Chose \\(5 + 6 = 11\\)",
        "rootCause": "Wrong Inverse Fact Used (Fact Family) — That is an addition sentence made from the same numbers.",
        "remediation": "The family of \\(5\\), \\(6\\) and \\(30\\): \\(5 × 6 = 30\\), \\(30 ÷ 5 = 6\\), \\(30 ÷ 6 = 5\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "question": "Look at the array: \\(5\\) rows, \\(9\\) dots in each. How many dots in all?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 342 206\" width=\"342\" height=\"206\" role=\"img\" aria-label=\"array: 5 rows of 9 dots\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>array: 5 rows of 9 dots</title>\n<rect width=\"342\" height=\"206\" rx=\"10\" fill=\"#fff4d6\"/>\n<circle class=\"dot\" cx=\"35\" cy=\"35\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"69\" cy=\"35\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"103\" cy=\"35\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"137\" cy=\"35\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"171\" cy=\"35\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"205\" cy=\"35\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"239\" cy=\"35\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"273\" cy=\"35\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"307\" cy=\"35\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"35\" cy=\"69\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"69\" cy=\"69\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"103\" cy=\"69\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"137\" cy=\"69\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"171\" cy=\"69\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"205\" cy=\"69\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"239\" cy=\"69\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"273\" cy=\"69\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"307\" cy=\"69\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"35\" cy=\"103\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"69\" cy=\"103\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"103\" cy=\"103\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"137\" cy=\"103\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"171\" cy=\"103\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"205\" cy=\"103\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"239\" cy=\"103\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"273\" cy=\"103\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"307\" cy=\"103\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"35\" cy=\"137\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"69\" cy=\"137\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"103\" cy=\"137\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"137\" cy=\"137\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"171\" cy=\"137\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"205\" cy=\"137\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"239\" cy=\"137\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"273\" cy=\"137\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"307\" cy=\"137\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"35\" cy=\"171\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"69\" cy=\"171\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"103\" cy=\"171\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"137\" cy=\"171\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"171\" cy=\"171\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"205\" cy=\"171\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"239\" cy=\"171\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"273\" cy=\"171\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"307\" cy=\"171\" r=\"9\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(54\\)",
        "correct": false,
        "feedback": "Chose \\(54\\). Counted one row twice, \\(45 + 9 = 54\\), which is \\(6 × 9\\) rather than \\(5 × 9 = 45\\).",
        "misconceptionId": "G4-WRONGQ:d9-A"
      },
      {
        "text": "\\(45\\)",
        "correct": true,
        "feedback": "Correct. \\(5\\) rows of \\(9\\) make \\(5 × 9 = 45\\)."
      },
      {
        "text": "\\(55\\)",
        "correct": false,
        "feedback": "Chose \\(55\\). That recalls one table fact wrongly in the multiplication. \\(5\\) rows of \\(9\\) make \\(5 × 9 = 45\\).",
        "misconceptionId": "G4-TABLES:d9-C"
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). That adds the rows and the columns. \\(5\\) rows of \\(9\\) make \\(5 × 9 = 45\\).",
        "misconceptionId": "G4-WRONGOP:d9-D"
      }
    ],
    "backward": "Counting objects set out in equal rows, from earlier years.",
    "forward": "In Chapter 4 an array like this shows why a number has the factors it has.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d9-A",
        "description": "Chose \\(54\\)",
        "rootCause": "Wrong Value Reported — Counted one row twice, \\(45 + 9 = 54\\), which is \\(6 × 9\\) rather than \\(5 × 9 = 45\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-TABLES:d9-C",
        "description": "Chose \\(55\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That recalls one table fact wrongly in the multiplication.",
        "remediation": "\\(5\\) rows of \\(9\\) make \\(5 × 9 = 45\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d9-D",
        "description": "Chose \\(14\\)",
        "rootCause": "Wrong Operation Substituted — That adds the rows and the columns.",
        "remediation": "\\(5\\) rows of \\(9\\) make \\(5 × 9 = 45\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "question": "Bricks stand in \\(6\\) equal stacks of \\(21\\). Count them by doubling \\(21\\) and then trebling. How many bricks?",
    "options": [
      {
        "text": "\\(84\\)",
        "correct": false,
        "feedback": "Chose \\(84\\). Doubled a second time instead of trebling, \\(21 × 2 = 42\\) and \\(42 × 2 = 84\\) instead of \\(42 × 3 = 126\\).",
        "misconceptionId": "G4-DOUBLE:d10-A"
      },
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). That multiplies by the first factor and stops, leaving the second step out. \\(21 × 2 = 42\\), then × \\(3\\) gives \\(126\\).",
        "misconceptionId": "G4-FACTORS:d10-B"
      },
      {
        "text": "\\(105\\)",
        "correct": false,
        "feedback": "Chose \\(105\\). That multiplies by each factor separately and adds the two answers. \\(21 × 2 = 42\\), then × \\(3\\) gives \\(126\\).",
        "misconceptionId": "G4-FACTORS:d10-C"
      },
      {
        "text": "\\(126\\)",
        "correct": true,
        "feedback": "Correct. \\(21 × 2 = 42\\), then × \\(3\\) gives \\(126\\)."
      }
    ],
    "backward": "Multiplying in easy steps through factors, from earlier years.",
    "forward": "In Chapter 4 the factors you use here are listed for every number.",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOUBLE:d10-A",
        "description": "Chose \\(84\\)",
        "rootCause": "Number Counted Twice or Left Out — Doubled a second time instead of trebling, \\(21 × 2 = 42\\) and \\(42 × 2 = 84\\) instead of \\(42 × 3 = 126\\).",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      },
      {
        "misconceptionId": "G4-FACTORS:d10-B",
        "description": "Chose \\(42\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — That multiplies by the first factor and stops, leaving the second step out.",
        "remediation": "\\(21 × 2 = 42\\), then × \\(3\\) gives \\(126\\)."
      },
      {
        "misconceptionId": "G4-FACTORS:d10-C",
        "description": "Chose \\(105\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — That multiplies by each factor separately and adds the two answers.",
        "remediation": "\\(21 × 2 = 42\\), then × \\(3\\) gives \\(126\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C4",
    "clusterName": "Division",
    "question": "Find the missing number: □ ÷ \\(7 = 6\\).",
    "options": [
      {
        "text": "\\(42\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 6 = 42\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). That swaps the missing number with a given one. \\(7 × 6 = 42\\).",
        "misconceptionId": "G4-FACTFAMILY:d11-B"
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). That adds the two given numbers. \\(7 × 6 = 42\\).",
        "misconceptionId": "G4-WRONGOP:d11-C"
      },
      {
        "text": "\\(49\\)",
        "correct": false,
        "feedback": "Chose \\(49\\). That is a table fact one row off. \\(7 × 6 = 42\\).",
        "misconceptionId": "G4-TABLES:d11-D"
      }
    ],
    "backward": "Checking an answer by the inverse, from Ch2.",
    "forward": "In Chapter 5 equal sharing leads to finding parts of quantities.",
    "misconceptions": [
      {
        "misconceptionId": "G4-FACTFAMILY:d11-B",
        "description": "Chose \\(6\\)",
        "rootCause": "Wrong Inverse Fact Used (Fact Family) — That swaps the missing number with a given one.",
        "remediation": "\\(7 × 6 = 42\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d11-C",
        "description": "Chose \\(13\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two given numbers.",
        "remediation": "\\(7 × 6 = 42\\)."
      },
      {
        "misconceptionId": "G4-TABLES:d11-D",
        "description": "Chose \\(49\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That is a table fact one row off.",
        "remediation": "\\(7 × 6 = 42\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "There are \\(4\\) plates with \\(6\\) sweets on each, as the picture shows. How many sweets altogether?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 468 108\" width=\"468\" height=\"108\" role=\"img\" aria-label=\"groups: 4 rings each labelled 6\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>groups: 4 rings each labelled 6</title>\n<rect width=\"468\" height=\"108\" rx=\"10\" fill=\"#fff4d6\"/>\n<ellipse class=\"ring\" cx=\"66\" cy=\"54\" rx=\"44\" ry=\"32\" fill=\"#fbd27a\" stroke=\"#1d2a3a\" stroke-width=\"2\"/>\n<text x=\"66\" y=\"62\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<ellipse class=\"ring\" cx=\"178\" cy=\"54\" rx=\"44\" ry=\"32\" fill=\"#fbd27a\" stroke=\"#1d2a3a\" stroke-width=\"2\"/>\n<text x=\"178\" y=\"62\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<ellipse class=\"ring\" cx=\"290\" cy=\"54\" rx=\"44\" ry=\"32\" fill=\"#fbd27a\" stroke=\"#1d2a3a\" stroke-width=\"2\"/>\n<text x=\"290\" y=\"62\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<ellipse class=\"ring\" cx=\"402\" cy=\"54\" rx=\"44\" ry=\"32\" fill=\"#fbd27a\" stroke=\"#1d2a3a\" stroke-width=\"2\"/>\n<text x=\"402\" y=\"62\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(24\\)",
        "correct": true,
        "feedback": "Correct. \\(4 × 6 = 24\\)."
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Counted one plate too many, \\(5 × 6 = 30\\) instead of \\(4 × 6 = 24\\).",
        "misconceptionId": "G4-COUNT:d12-B"
      },
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). That counts the groups right but puts one item too many in each group. \\(4 × 6 = 24\\).",
        "misconceptionId": "G4-COUNT:d12-C"
      },
      {
        "text": "\\(26\\)",
        "correct": false,
        "feedback": "Chose \\(26\\). That writes one digit of the product wrong, so the answer is out in one place. \\(4 × 6 = 24\\).",
        "misconceptionId": "G4-TABLES:d12-D"
      }
    ],
    "backward": "Adding the same number again and again, from earlier years.",
    "forward": "In Chapter 12 these stories grow into problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:d12-B",
        "description": "Chose \\(30\\)",
        "rootCause": "Counting Off-By-One — Counted one plate too many, \\(5 × 6 = 30\\) instead of \\(4 × 6 = 24\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G4-COUNT:d12-C",
        "description": "Chose \\(28\\)",
        "rootCause": "Counting Off-By-One — That counts the groups right but puts one item too many in each group.",
        "remediation": "\\(4 × 6 = 24\\)."
      },
      {
        "misconceptionId": "G4-TABLES:d12-D",
        "description": "Chose \\(26\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That writes one digit of the product wrong, so the answer is out in one place.",
        "remediation": "\\(4 × 6 = 24\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "question": "Work out \\(9 × 9\\) as ten groups with one group taken away.",
    "options": [
      {
        "text": "\\(91\\)",
        "correct": false,
        "feedback": "Chose \\(91\\). Took \\(9 × 10\\) as \\(100\\) and then took away \\(9\\), \\(100 − 9 = 91\\) instead of \\(90 − 9 = 81\\).",
        "misconceptionId": "G4-TABLES:d13-A"
      },
      {
        "text": "\\(81\\)",
        "correct": true,
        "feedback": "Correct. \\(9 × 10 = 90\\), take away \\(9\\): \\(81\\)."
      },
      {
        "text": "\\(99\\)",
        "correct": false,
        "feedback": "Chose \\(99\\). That adds the adjustment where it is taken away. \\(9 × 10 = 90\\), take away \\(9\\): \\(81\\).",
        "misconceptionId": "G4-NEARMULT:d13-C"
      },
      {
        "text": "\\(89\\)",
        "correct": false,
        "feedback": "Chose \\(89\\). Took away one glass instead of one group of nine, \\(90 − 1 = 89\\) instead of \\(90 − 9 = 81\\).",
        "misconceptionId": "G4-REPEAT:d13-D"
      }
    ],
    "backward": "Adding and subtracting near multiples of ten and a hundred, from Ch2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:d13-A",
        "description": "Chose \\(91\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(9 × 10\\) as \\(100\\) and then took away \\(9\\), \\(100 − 9 = 91\\) instead of \\(90 − 9 = 81\\).",
        "remediation": "Say the table fact slowly or count up in the table, then check it with the inverse."
      },
      {
        "misconceptionId": "G4-NEARMULT:d13-C",
        "description": "Chose \\(99\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That adds the adjustment where it is taken away.",
        "remediation": "\\(9 × 10 = 90\\), take away \\(9\\): \\(81\\)."
      },
      {
        "misconceptionId": "G4-REPEAT:d13-D",
        "description": "Chose \\(89\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Took away one glass instead of one group of nine, \\(90 − 1 = 89\\) instead of \\(90 − 9 = 81\\).",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Division",
    "question": "What is \\(90 ÷ 6\\)?",
    "options": [
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Counted one group too many, \\(6 × 16 = 96\\), which is past \\(90\\), instead of \\(6 × 15 = 90\\).",
        "misconceptionId": "G4-TABLES:d14-A"
      },
      {
        "text": "\\(25\\)",
        "correct": false,
        "feedback": "Chose \\(25\\). That recalls one table fact wrongly at one step. \\(90 ÷ 6 = 15\\): divide place by place, carrying each leftover.",
        "misconceptionId": "G4-TABLES:d14-B"
      },
      {
        "text": "\\(15\\)",
        "correct": true,
        "feedback": "Correct. \\(90 ÷ 6 = 15\\): divide place by place, carrying each leftover."
      },
      {
        "text": "\\(84\\)",
        "correct": false,
        "feedback": "Chose \\(84\\). That subtracts the divisor instead of dividing by it. \\(90 ÷ 6 = 15\\): divide place by place, carrying each leftover.",
        "misconceptionId": "G4-OPSWAP:d14-D"
      }
    ],
    "backward": "The multiplication tables up to \\(10\\), from earlier years.",
    "forward": "In Chapter 5 equal sharing leads to finding parts of quantities.",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:d14-A",
        "description": "Chose \\(16\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Counted one group too many, \\(6 × 16 = 96\\), which is past \\(90\\), instead of \\(6 × 15 = 90\\).",
        "remediation": "Say the table fact slowly or count up in the table, then check it with the inverse."
      },
      {
        "misconceptionId": "G4-TABLES:d14-B",
        "description": "Chose \\(25\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That recalls one table fact wrongly at one step.",
        "remediation": "\\(90 ÷ 6 = 15\\): divide place by place, carrying each leftover."
      },
      {
        "misconceptionId": "G4-OPSWAP:d14-D",
        "description": "Chose \\(84\\)",
        "rootCause": "Wrong Operation Substituted — That subtracts the divisor instead of dividing by it.",
        "remediation": "\\(90 ÷ 6 = 15\\): divide place by place, carrying each leftover."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "What number makes this true: \\(5\\) × □ = \\(40\\)?",
    "options": [
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Divided by \\(4\\) instead of the \\(5\\) the sentence gives, \\(40 ÷ 4 = 10\\) instead of \\(40 ÷ 5 = 8\\).",
        "misconceptionId": "G4-WRONGOP:d15-A"
      },
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. \\(40 ÷ 5 = 8\\), because \\(5 × 8 = 40\\)."
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). That is a table fact one row off. \\(40 ÷ 5 = 8\\), because \\(5 × 8 = 40\\).",
        "misconceptionId": "G4-TABLES:d15-C"
      },
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). That takes the known factor away instead of dividing by it. \\(40 ÷ 5 = 8\\), because \\(5 × 8 = 40\\).",
        "misconceptionId": "G4-OPSWAP:d15-D"
      }
    ],
    "backward": "Checking an answer by the inverse, from Ch2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d15-A",
        "description": "Chose \\(10\\)",
        "rootCause": "Wrong Operation Substituted — Divided by \\(4\\) instead of the \\(5\\) the sentence gives, \\(40 ÷ 4 = 10\\) instead of \\(40 ÷ 5 = 8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-TABLES:d15-C",
        "description": "Chose \\(9\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That is a table fact one row off.",
        "remediation": "\\(40 ÷ 5 = 8\\), because \\(5 × 8 = 40\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:d15-D",
        "description": "Chose \\(35\\)",
        "rootCause": "Wrong Operation Substituted — That takes the known factor away instead of dividing by it.",
        "remediation": "\\(40 ÷ 5 = 8\\), because \\(5 × 8 = 40\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "question": "A flower seller ties \\(9\\) dozen marigolds (\\(12\\) to a dozen). How many flowers is that?",
    "options": [
      {
        "text": "\\(90\\)",
        "correct": false,
        "feedback": "Chose \\(90\\). That counts a dozen as ten. \\(9\\) dozen is \\(9 × 12 = 108\\).",
        "misconceptionId": "G4-DOZEN:d16-A"
      },
      {
        "text": "\\(118\\)",
        "correct": false,
        "feedback": "Chose \\(118\\). Carried \\(2\\) instead of \\(1\\) out of \\(2 × 9 = 18\\), so the tens gave \\(9 + 2 = 11\\) and the answer read \\(118\\) instead of \\(108\\).",
        "misconceptionId": "G4-CARRY:d16-B"
      },
      {
        "text": "\\(108\\)",
        "correct": true,
        "feedback": "Correct. \\(9\\) dozen is \\(9 × 12 = 108\\)."
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). That adds \\(12\\) instead of multiplying by it. \\(9\\) dozen is \\(9 × 12 = 108\\).",
        "misconceptionId": "G4-OPSWAP:d16-D"
      }
    ],
    "backward": "Counting in twelves, from earlier years.",
    "forward": "In Chapter 4 these tables lead to factors and multiples.",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOZEN:d16-A",
        "description": "Chose \\(90\\)",
        "rootCause": "Dozen Counted as Ten (Unit Conversion) — That counts a dozen as ten.",
        "remediation": "\\(9\\) dozen is \\(9 × 12 = 108\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d16-B",
        "description": "Chose \\(118\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Carried \\(2\\) instead of \\(1\\) out of \\(2 × 9 = 18\\), so the tens gave \\(9 + 2 = 11\\) and the answer read \\(118\\) instead of \\(108\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G4-OPSWAP:d16-D",
        "description": "Chose \\(21\\)",
        "rootCause": "Wrong Operation Substituted — That adds \\(12\\) instead of multiplying by it.",
        "remediation": "\\(9\\) dozen is \\(9 × 12 = 108\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "\\(80\\) seeds are shared equally into \\(5\\) pots, as the picture shows. How many seeds per pot?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 674 140\" width=\"674\" height=\"140\" role=\"img\" aria-label=\"groups: a bag labelled 80 and 5 empty rings\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>groups: a bag labelled 80 and 5 empty rings</title>\n<rect width=\"674\" height=\"140\" rx=\"10\" fill=\"#effcf7\"/>\n<path class=\"bag\" d=\"M 40 44.0 q 42.0 -26 84 0 l 12 66 q -60.0 22 -96 0 z\" fill=\"#ffc533\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<text x=\"82.0\" y=\"80.0\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#103a3a\">80</text>\n<ellipse class=\"ring\" cx=\"204\" cy=\"52\" rx=\"40\" ry=\"30\" fill=\"none\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<ellipse class=\"ring\" cx=\"306\" cy=\"52\" rx=\"40\" ry=\"30\" fill=\"none\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<ellipse class=\"ring\" cx=\"408\" cy=\"52\" rx=\"40\" ry=\"30\" fill=\"none\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<ellipse class=\"ring\" cx=\"510\" cy=\"52\" rx=\"40\" ry=\"30\" fill=\"none\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<ellipse class=\"ring\" cx=\"612\" cy=\"52\" rx=\"40\" ry=\"30\" fill=\"none\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(16\\)",
        "correct": true,
        "feedback": "Correct. \\(80 ÷ 5 = 16\\), because \\(5 × 16 = 80\\)."
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Divided by \\(4\\) instead of \\(5\\), \\(80 ÷ 4 = 20\\). \\(80 ÷ 5 = 16\\), because \\(5 × 16 = 80\\).",
        "misconceptionId": "G4-WRONGOP:d17-B"
      },
      {
        "text": "\\(75\\)",
        "correct": false,
        "feedback": "Chose \\(75\\). That takes the number of shares away instead of dividing. \\(80 ÷ 5 = 16\\), because \\(5 × 16 = 80\\).",
        "misconceptionId": "G4-OPSWAP:d17-C"
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). That counts the groups right but puts one item too many in each group. \\(80 ÷ 5 = 16\\), because \\(5 × 16 = 80\\).",
        "misconceptionId": "G4-COUNT:d17-D"
      }
    ],
    "backward": "Sharing small counts equally, from earlier years.",
    "forward": "In Chapter 5 equal sharing becomes finding a part of a quantity.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d17-B",
        "description": "Chose \\(20\\)",
        "rootCause": "Wrong Operation Substituted — Divided by \\(4\\) instead of \\(5\\), \\(80 ÷ 4 = 20\\).",
        "remediation": "\\(80 ÷ 5 = 16\\), because \\(5 × 16 = 80\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:d17-C",
        "description": "Chose \\(75\\)",
        "rootCause": "Wrong Operation Substituted — That takes the number of shares away instead of dividing.",
        "remediation": "\\(80 ÷ 5 = 16\\), because \\(5 × 16 = 80\\)."
      },
      {
        "misconceptionId": "G4-COUNT:d17-D",
        "description": "Chose \\(17\\)",
        "rootCause": "Counting Off-By-One — That counts the groups right but puts one item too many in each group.",
        "remediation": "\\(80 ÷ 5 = 16\\), because \\(5 × 16 = 80\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "What is \\(34 × 8\\)?",
    "options": [
      {
        "text": "\\(272\\)",
        "correct": true,
        "feedback": "Correct. \\(34 × 8 = 272\\), working right to left and carrying between columns."
      },
      {
        "text": "\\(482\\)",
        "correct": false,
        "feedback": "Chose \\(482\\). That adds the carry to the digit before multiplying it. \\(34 × 8 = 272\\), working right to left and carrying between columns.",
        "misconceptionId": "G4-CARRY:d18-B"
      },
      {
        "text": "\\(302\\)",
        "correct": false,
        "feedback": "Chose \\(302\\). That adds one carry twice. \\(34 × 8 = 272\\), working right to left and carrying between columns.",
        "misconceptionId": "G4-CARRY:d18-C"
      },
      {
        "text": "\\(242\\)",
        "correct": false,
        "feedback": "Chose \\(242\\). That leaves out a carry between columns. \\(34 × 8 = 272\\), working right to left and carrying between columns.",
        "misconceptionId": "G4-CARRY:d18-D"
      }
    ],
    "backward": "The multiplication tables up to \\(10\\), from earlier years.",
    "forward": "In Chapter 12 the column method sits inside problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:d18-B",
        "description": "Chose \\(482\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That adds the carry to the digit before multiplying it.",
        "remediation": "\\(34 × 8 = 272\\), working right to left and carrying between columns."
      },
      {
        "misconceptionId": "G4-CARRY:d18-C",
        "description": "Chose \\(302\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That adds one carry twice.",
        "remediation": "\\(34 × 8 = 272\\), working right to left and carrying between columns."
      },
      {
        "misconceptionId": "G4-CARRY:d18-D",
        "description": "Chose \\(242\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That leaves out a carry between columns.",
        "remediation": "\\(34 × 8 = 272\\), working right to left and carrying between columns."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "question": "\\(32\\) is how many times \\(8\\)?",
    "options": [
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). That uses the fact one row off, so the count of times is one off. \\(32 ÷ 8 = 4\\), so \\(32\\) is \\(4\\) times \\(8\\).",
        "misconceptionId": "G4-TABLES:d19-A"
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). That finds the difference of the two numbers. \\(32 ÷ 8 = 4\\), so \\(32\\) is \\(4\\) times \\(8\\).",
        "misconceptionId": "G4-WRONGOP:d19-B"
      },
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(32 ÷ 8 = 4\\), so \\(32\\) is \\(4\\) times \\(8\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). That recalls one table fact wrongly while dividing. \\(32 ÷ 8 = 4\\), so \\(32\\) is \\(4\\) times \\(8\\).",
        "misconceptionId": "G4-TABLES:d19-D"
      }
    ],
    "backward": "The multiplication tables up to \\(10\\), from earlier years.",
    "forward": "In Chapter 4 these tables lead to factors and multiples.",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:d19-A",
        "description": "Chose \\(5\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That uses the fact one row off, so the count of times is one off.",
        "remediation": "\\(32 ÷ 8 = 4\\), so \\(32\\) is \\(4\\) times \\(8\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d19-B",
        "description": "Chose \\(24\\)",
        "rootCause": "Wrong Operation Substituted — That finds the difference of the two numbers.",
        "remediation": "\\(32 ÷ 8 = 4\\), so \\(32\\) is \\(4\\) times \\(8\\)."
      },
      {
        "misconceptionId": "G4-TABLES:d19-D",
        "description": "Chose \\(6\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That recalls one table fact wrongly while dividing.",
        "remediation": "\\(32 ÷ 8 = 4\\), so \\(32\\) is \\(4\\) times \\(8\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Division",
    "question": "What number makes this true: □ ÷ \\(8 = 7\\)?",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). That swaps the missing number with a given one. \\(8 × 7 = 56\\).",
        "misconceptionId": "G4-FACTFAMILY:d20-A"
      },
      {
        "text": "\\(56\\)",
        "correct": true,
        "feedback": "Correct. \\(8 × 7 = 56\\)."
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). That adds the two given numbers. \\(8 × 7 = 56\\).",
        "misconceptionId": "G4-WRONGOP:d20-C"
      },
      {
        "text": "\\(64\\)",
        "correct": false,
        "feedback": "Chose \\(64\\). That is a table fact one row off. \\(8 × 7 = 56\\).",
        "misconceptionId": "G4-TABLES:d20-D"
      }
    ],
    "backward": "Checking an answer by the inverse, from Ch2.",
    "forward": "In Chapter 5 equal sharing leads to finding parts of quantities.",
    "misconceptions": [
      {
        "misconceptionId": "G4-FACTFAMILY:d20-A",
        "description": "Chose \\(7\\)",
        "rootCause": "Wrong Inverse Fact Used (Fact Family) — That swaps the missing number with a given one.",
        "remediation": "\\(8 × 7 = 56\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d20-C",
        "description": "Chose \\(15\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two given numbers.",
        "remediation": "\\(8 × 7 = 56\\)."
      },
      {
        "misconceptionId": "G4-TABLES:d20-D",
        "description": "Chose \\(64\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That is a table fact one row off.",
        "remediation": "\\(8 × 7 = 56\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "question": "What is \\(9 × 6\\)? Double \\(9\\), then treble the answer.",
    "options": [
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). That adds the second factor instead of multiplying by it. \\(9 × 2 = 18\\), then × \\(3\\) gives \\(54\\).",
        "misconceptionId": "G4-OPSWAP:d21-A"
      },
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). That multiplies by each factor separately and adds the two answers. \\(9 × 2 = 18\\), then × \\(3\\) gives \\(54\\).",
        "misconceptionId": "G4-FACTORS:d21-B"
      },
      {
        "text": "\\(54\\)",
        "correct": true,
        "feedback": "Correct. \\(9 × 2 = 18\\), then × \\(3\\) gives \\(54\\)."
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). That multiplies by the first factor and stops, leaving the second step out. \\(9 × 2 = 18\\), then × \\(3\\) gives \\(54\\).",
        "misconceptionId": "G4-FACTORS:d21-D"
      }
    ],
    "backward": "Multiplying in easy steps through factors, from earlier years.",
    "forward": "In Chapter 4 the factors you use here are listed for every number.",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:d21-A",
        "description": "Chose \\(21\\)",
        "rootCause": "Wrong Operation Substituted — That adds the second factor instead of multiplying by it.",
        "remediation": "\\(9 × 2 = 18\\), then × \\(3\\) gives \\(54\\)."
      },
      {
        "misconceptionId": "G4-FACTORS:d21-B",
        "description": "Chose \\(45\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — That multiplies by each factor separately and adds the two answers.",
        "remediation": "\\(9 × 2 = 18\\), then × \\(3\\) gives \\(54\\)."
      },
      {
        "misconceptionId": "G4-FACTORS:d21-D",
        "description": "Chose \\(18\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — That multiplies by the first factor and stops, leaving the second step out.",
        "remediation": "\\(9 × 2 = 18\\), then × \\(3\\) gives \\(54\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "\\(3\\)□ × \\(9 = 342\\). Which digit was rubbed out?",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). That takes a digit from the wrong column. \\(38 × 9 = 342\\), so the hidden digit is \\(8\\).",
        "misconceptionId": "G4-OTHER:d22-A"
      },
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. \\(38 × 9 = 342\\), so the hidden digit is \\(8\\)."
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). That counts the carry as one where the column needs none, so the digit is one out. \\(38 × 9 = 342\\), so the hidden digit is \\(8\\).",
        "misconceptionId": "G4-CARRY:d22-C"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). That counts a carry of two where the column needs none, so the digit is two out. \\(38 × 9 = 342\\), so the hidden digit is \\(8\\).",
        "misconceptionId": "G4-CARRY:d22-D"
      }
    ],
    "backward": "Finding a missing digit in a written sum, from Ch2.",
    "forward": "In Chapter 12 the column method is used inside problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d22-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That takes a digit from the wrong column.",
        "remediation": "\\(38 × 9 = 342\\), so the hidden digit is \\(8\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d22-C",
        "description": "Chose \\(9\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That counts the carry as one where the column needs none, so the digit is one out.",
        "remediation": "\\(38 × 9 = 342\\), so the hidden digit is \\(8\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d22-D",
        "description": "Chose \\(6\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That counts a carry of two where the column needs none, so the digit is two out.",
        "remediation": "\\(38 × 9 = 342\\), so the hidden digit is \\(8\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "Find the missing number: \\(5\\) × □ = \\(20\\).",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). That writes one digit of the working wrongly, so the answer is out by a little. \\(20 ÷ 5 = 4\\), because \\(5 × 4 = 20\\).",
        "misconceptionId": "G4-TABLES:d23-A"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). That takes the known factor away instead of dividing by it. \\(20 ÷ 5 = 4\\), because \\(5 × 4 = 20\\).",
        "misconceptionId": "G4-OPSWAP:d23-B"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). That is a table fact one row off. \\(20 ÷ 5 = 4\\), because \\(5 × 4 = 20\\).",
        "misconceptionId": "G4-TABLES:d23-C"
      },
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(20 ÷ 5 = 4\\), because \\(5 × 4 = 20\\)."
      }
    ],
    "backward": "Checking an answer by the inverse, from Ch2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:d23-A",
        "description": "Chose \\(6\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That writes one digit of the working wrongly, so the answer is out by a little.",
        "remediation": "\\(20 ÷ 5 = 4\\), because \\(5 × 4 = 20\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:d23-B",
        "description": "Chose \\(15\\)",
        "rootCause": "Wrong Operation Substituted — That takes the known factor away instead of dividing by it.",
        "remediation": "\\(20 ÷ 5 = 4\\), because \\(5 × 4 = 20\\)."
      },
      {
        "misconceptionId": "G4-TABLES:d23-C",
        "description": "Chose \\(5\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That is a table fact one row off.",
        "remediation": "\\(20 ÷ 5 = 4\\), because \\(5 × 4 = 20\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "The school fete committee shares ₹ \\(48\\) equally among \\(3\\) stalls. How much does each stall get?",
    "options": [
      {
        "text": "₹ \\(12\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(12\\). Divided by one stall too many, \\(48 ÷ 4 = 12\\) instead of \\(48 ÷ 3 = 16\\).",
        "misconceptionId": "G4-WRONGOP:d24-A"
      },
      {
        "text": "₹ \\(18\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(18\\). Shared ten to each stall and gave the \\(18\\) left over as the answer, instead of sharing that as \\(6\\) more each: \\(10 + 6 = 16\\).",
        "misconceptionId": "G4-REMAINDER:d24-B"
      },
      {
        "text": "₹ \\(51\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(51\\). That adds the two numbers of the story. \\(48 ÷ 3 = 16\\), because \\(3 × 16 = 48\\).",
        "misconceptionId": "G4-WRONGOP:d24-C"
      },
      {
        "text": "₹ \\(16\\)",
        "correct": true,
        "feedback": "Correct. \\(48 ÷ 3 = 16\\), because \\(3 × 16 = 48\\)."
      }
    ],
    "backward": "Sharing small counts equally, from earlier years.",
    "forward": "In Chapter 5 equal sharing becomes finding a part of a quantity.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d24-A",
        "description": "Chose ₹ \\(12\\)",
        "rootCause": "Wrong Operation Substituted — Divided by one stall too many, \\(48 ÷ 4 = 12\\) instead of \\(48 ÷ 3 = 16\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-REMAINDER:d24-B",
        "description": "Chose ₹ \\(18\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Shared ten to each stall and gave the \\(18\\) left over as the answer, instead of sharing that as \\(6\\) more each: \\(10 + 6 = 16\\).",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      },
      {
        "misconceptionId": "G4-WRONGOP:d24-C",
        "description": "Chose ₹ \\(51\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers of the story.",
        "remediation": "\\(48 ÷ 3 = 16\\), because \\(3 × 16 = 48\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "One digit of the answer is hidden: \\(43 × 6 = 2\\)□\\(8\\). What digit does □ stand for?",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Left out the carry of \\(1\\) from the ones, \\(4 × 6 = 24\\), so the tens read \\(4\\) instead of \\(24 + 1 = 25\\).",
        "misconceptionId": "G4-CARRY:r1-A"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). That takes a digit from the wrong column. \\(43 × 6 = 258\\), so the hidden digit is \\(5\\).",
        "misconceptionId": "G4-OTHER:r1-B"
      },
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. \\(43 × 6 = 258\\), so the hidden digit is \\(5\\)."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). That counts a carry of two where the column needs none, so the digit is two out. \\(43 × 6 = 258\\), so the hidden digit is \\(5\\).",
        "misconceptionId": "G4-CARRY:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a hidden digit in a worked multiplication.",
    "forward": "In Chapter 12 the column method is used inside problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:r1-A",
        "description": "Chose \\(4\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Left out the carry of \\(1\\) from the ones, \\(4 × 6 = 24\\), so the tens read \\(4\\) instead of \\(24 + 1 = 25\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G4-OTHER:r1-B",
        "description": "Chose \\(8\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That takes a digit from the wrong column.",
        "remediation": "\\(43 × 6 = 258\\), so the hidden digit is \\(5\\)."
      },
      {
        "misconceptionId": "G4-CARRY:r1-D",
        "description": "Chose \\(7\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That counts a carry of two where the column needs none, so the digit is two out.",
        "remediation": "\\(43 × 6 = 258\\), so the hidden digit is \\(5\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "question": "At the school fete ring toss, Varun scores \\(54\\) and Aditi scores \\(9\\). The first score is how many times the second?",
    "options": [
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). Wrote the answer one place to the left, so \\(54 ÷ 9 = 6\\) was set down as \\(60\\).",
        "misconceptionId": "G4-PLACEVALUE:r2-A"
      },
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. \\(54 ÷ 9 = 6\\), so \\(54\\) is \\(6\\) times \\(9\\)."
      },
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). That finds the difference of the two numbers. \\(54 ÷ 9 = 6\\), so \\(54\\) is \\(6\\) times \\(9\\).",
        "misconceptionId": "G4-WRONGOP:r2-C"
      },
      {
        "text": "\\(63\\)",
        "correct": false,
        "feedback": "Chose \\(63\\). That adds the two numbers. \\(54 ÷ 9 = 6\\), so \\(54\\) is \\(6\\) times \\(9\\).",
        "misconceptionId": "G4-WRONGOP:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how many times one number is of another.",
    "forward": "In Chapter 4 these tables lead to factors and multiples.",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:r2-A",
        "description": "Chose \\(60\\)",
        "rootCause": "Place Value Confused (Digit Value) — Wrote the answer one place to the left, so \\(54 ÷ 9 = 6\\) was set down as \\(60\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-WRONGOP:r2-C",
        "description": "Chose \\(45\\)",
        "rootCause": "Wrong Operation Substituted — That finds the difference of the two numbers.",
        "remediation": "\\(54 ÷ 9 = 6\\), so \\(54\\) is \\(6\\) times \\(9\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:r2-D",
        "description": "Chose \\(63\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers.",
        "remediation": "\\(54 ÷ 9 = 6\\), so \\(54\\) is \\(6\\) times \\(9\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "The picture shows \\(40\\) marbles shared equally among \\(5\\) children. How many does each child get?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 674 140\" width=\"674\" height=\"140\" role=\"img\" aria-label=\"groups: a bag labelled 40 and 5 empty rings\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>groups: a bag labelled 40 and 5 empty rings</title>\n<rect width=\"674\" height=\"140\" rx=\"10\" fill=\"#effcf7\"/>\n<path class=\"bag\" d=\"M 40 44.0 q 42.0 -26 84 0 l 12 66 q -60.0 22 -96 0 z\" fill=\"#ffc533\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<text x=\"82.0\" y=\"80.0\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#103a3a\">40</text>\n<ellipse class=\"ring\" cx=\"204\" cy=\"52\" rx=\"40\" ry=\"30\" fill=\"none\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<ellipse class=\"ring\" cx=\"306\" cy=\"52\" rx=\"40\" ry=\"30\" fill=\"none\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<ellipse class=\"ring\" cx=\"408\" cy=\"52\" rx=\"40\" ry=\"30\" fill=\"none\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<ellipse class=\"ring\" cx=\"510\" cy=\"52\" rx=\"40\" ry=\"30\" fill=\"none\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<ellipse class=\"ring\" cx=\"612\" cy=\"52\" rx=\"40\" ry=\"30\" fill=\"none\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). That takes the number of shares away instead of dividing. \\(40 ÷ 5 = 8\\), because \\(5 × 8 = 40\\).",
        "misconceptionId": "G4-OPSWAP:r3-A"
      },
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. \\(40 ÷ 5 = 8\\), because \\(5 × 8 = 40\\)."
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Used \\(4 × 10 = 40\\) in place of \\(5 × 8 = 40\\) and so shared into \\(4\\) groups, \\(40 ÷ 4 = 10\\).",
        "misconceptionId": "G4-TABLES:r3-C"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). That counts the groups right but puts one item too many in each group. \\(40 ÷ 5 = 8\\), because \\(5 × 8 = 40\\).",
        "misconceptionId": "G4-COUNT:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for sharing a count or an amount equally.",
    "forward": "In Chapter 5 equal sharing becomes finding a part of a quantity.",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:r3-A",
        "description": "Chose \\(35\\)",
        "rootCause": "Wrong Operation Substituted — That takes the number of shares away instead of dividing.",
        "remediation": "\\(40 ÷ 5 = 8\\), because \\(5 × 8 = 40\\)."
      },
      {
        "misconceptionId": "G4-TABLES:r3-C",
        "description": "Chose \\(10\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Used \\(4 × 10 = 40\\) in place of \\(5 × 8 = 40\\) and so shared into \\(4\\) groups, \\(40 ÷ 4 = 10\\).",
        "remediation": "Say the table fact slowly or count up in the table, then check it with the inverse."
      },
      {
        "misconceptionId": "G4-COUNT:r3-D",
        "description": "Chose \\(9\\)",
        "rootCause": "Counting Off-By-One — That counts the groups right but puts one item too many in each group.",
        "remediation": "\\(40 ÷ 5 = 8\\), because \\(5 × 8 = 40\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "question": "\\(9\\) trays of \\(7\\) cups reach a tea stall. Count \\(10\\) trays, then take one tray away. How many cups?",
    "options": [
      {
        "text": "\\(63\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 10 = 70\\), take away \\(7\\): \\(63\\)."
      },
      {
        "text": "\\(70\\)",
        "correct": false,
        "feedback": "Chose \\(70\\). That multiplies by the round number and stops. \\(7 × 10 = 70\\), take away \\(7\\): \\(63\\).",
        "misconceptionId": "G4-ROUND:r4-B"
      },
      {
        "text": "\\(77\\)",
        "correct": false,
        "feedback": "Chose \\(77\\). That adds the adjustment where it is taken away. \\(7 × 10 = 70\\), take away \\(7\\): \\(63\\).",
        "misconceptionId": "G4-NEARMULT:r4-C"
      },
      {
        "text": "\\(56\\)",
        "correct": false,
        "feedback": "Chose \\(56\\). That applies the adjustment twice. \\(7 × 10 = 70\\), take away \\(7\\): \\(63\\).",
        "misconceptionId": "G4-NEARMULT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying by \\(9\\), \\(19\\), \\(21\\) or \\(25\\) by adjusting a round number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:r4-B",
        "description": "Chose \\(70\\)",
        "rootCause": "Rounding or Significant Figures Error — That multiplies by the round number and stops.",
        "remediation": "\\(7 × 10 = 70\\), take away \\(7\\): \\(63\\)."
      },
      {
        "misconceptionId": "G4-NEARMULT:r4-C",
        "description": "Chose \\(77\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That adds the adjustment where it is taken away.",
        "remediation": "\\(7 × 10 = 70\\), take away \\(7\\): \\(63\\)."
      },
      {
        "misconceptionId": "G4-NEARMULT:r4-D",
        "description": "Chose \\(56\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That applies the adjustment twice.",
        "remediation": "\\(7 × 10 = 70\\), take away \\(7\\): \\(63\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "question": "The picture shows a field with \\(5\\) rows of \\(6\\) saplings. How many saplings are planted?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 206\" width=\"240\" height=\"206\" role=\"img\" aria-label=\"array: 5 rows of 6 dots\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>array: 5 rows of 6 dots</title>\n<rect width=\"240\" height=\"206\" rx=\"10\" fill=\"#effcf7\"/>\n<circle class=\"dot\" cx=\"35\" cy=\"35\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"69\" cy=\"35\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"103\" cy=\"35\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"137\" cy=\"35\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"171\" cy=\"35\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"205\" cy=\"35\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"35\" cy=\"69\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"69\" cy=\"69\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"103\" cy=\"69\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"137\" cy=\"69\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"171\" cy=\"69\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"205\" cy=\"69\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"35\" cy=\"103\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"69\" cy=\"103\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"103\" cy=\"103\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"137\" cy=\"103\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"171\" cy=\"103\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"205\" cy=\"103\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"35\" cy=\"137\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"69\" cy=\"137\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"103\" cy=\"137\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"137\" cy=\"137\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"171\" cy=\"137\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"205\" cy=\"137\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"35\" cy=\"171\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"69\" cy=\"171\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"103\" cy=\"171\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"137\" cy=\"171\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"171\" cy=\"171\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n<circle class=\"dot\" cx=\"205\" cy=\"171\" r=\"9\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). That counts the dots around the edge instead of all of them. \\(5\\) rows of \\(6\\) make \\(5 × 6 = 30\\).",
        "misconceptionId": "G4-COUNT:r5-A"
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Counted one row twice over, \\(30 + 6 = 36\\), which is \\(6 × 6\\) rather than \\(5 × 6 = 30\\).",
        "misconceptionId": "G4-WRONGQ:r5-B"
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). That adds the rows and the columns. \\(5\\) rows of \\(6\\) make \\(5 × 6 = 30\\).",
        "misconceptionId": "G4-WRONGOP:r5-C"
      },
      {
        "text": "\\(30\\)",
        "correct": true,
        "feedback": "Correct. \\(5\\) rows of \\(6\\) make \\(5 × 6 = 30\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading the total of an array of rows and columns.",
    "forward": "In Chapter 4 an array like this shows why a number has the factors it has.",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:r5-A",
        "description": "Chose \\(18\\)",
        "rootCause": "Counting Off-By-One — That counts the dots around the edge instead of all of them.",
        "remediation": "\\(5\\) rows of \\(6\\) make \\(5 × 6 = 30\\)."
      },
      {
        "misconceptionId": "G4-WRONGQ:r5-B",
        "description": "Chose \\(36\\)",
        "rootCause": "Wrong Value Reported — Counted one row twice over, \\(30 + 6 = 36\\), which is \\(6 × 6\\) rather than \\(5 × 6 = 30\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-WRONGOP:r5-C",
        "description": "Chose \\(11\\)",
        "rootCause": "Wrong Operation Substituted — That adds the rows and the columns.",
        "remediation": "\\(5\\) rows of \\(6\\) make \\(5 × 6 = 30\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C4",
    "clusterName": "Division",
    "question": "Find the missing divisor: \\(63\\) ÷ □ = \\(9\\).",
    "options": [
      {
        "text": "\\(70\\)",
        "correct": false,
        "feedback": "Chose \\(70\\). Wrote the divisor one place to the left: \\(63 ÷ 7 = 9\\), so the divisor is \\(7\\), set down as \\(70\\).",
        "misconceptionId": "G4-PLACEVALUE:r6-A"
      },
      {
        "text": "\\(7\\)",
        "correct": true,
        "feedback": "Correct. \\(63 ÷ 7 = 9\\), because \\(7 × 9 = 63\\)."
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). That swaps the missing number with a given one. \\(63 ÷ 7 = 9\\), because \\(7 × 9 = 63\\).",
        "misconceptionId": "G4-FACTFAMILY:r6-C"
      },
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\). That adds the two given numbers. \\(63 ÷ 7 = 9\\), because \\(7 × 9 = 63\\).",
        "misconceptionId": "G4-WRONGOP:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing number in a division sentence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:r6-A",
        "description": "Chose \\(70\\)",
        "rootCause": "Place Value Confused (Digit Value) — Wrote the divisor one place to the left: \\(63 ÷ 7 = 9\\), so the divisor is \\(7\\), set down as \\(70\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-FACTFAMILY:r6-C",
        "description": "Chose \\(9\\)",
        "rootCause": "Wrong Inverse Fact Used (Fact Family) — That swaps the missing number with a given one.",
        "remediation": "\\(63 ÷ 7 = 9\\), because \\(7 × 9 = 63\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:r6-D",
        "description": "Chose \\(72\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two given numbers.",
        "remediation": "\\(63 ÷ 7 = 9\\), because \\(7 × 9 = 63\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "A cycle shop charges ₹ \\(76\\) for a tube. What do \\(8\\) tubes cost?",
    "options": [
      {
        "text": "₹ \\(84\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(84\\). That adds the two numbers of the story. \\(8 × 76 = 608\\).",
        "misconceptionId": "G4-WRONGOP:r7-A"
      },
      {
        "text": "₹ \\(608\\)",
        "correct": true,
        "feedback": "Correct. \\(8 × 76 = 608\\)."
      },
      {
        "text": "₹ \\(684\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(684\\). Multiplied by one tube too many, \\(9 × 76 = 684\\) instead of \\(8 × 76 = 608\\).",
        "misconceptionId": "G4-WRONGOP:r7-C"
      },
      {
        "text": "₹ \\(616\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(616\\). That counts the groups right but puts one item too many in each group. \\(8 × 76 = 608\\).",
        "misconceptionId": "G4-COUNT:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the total of equal groups.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r7-A",
        "description": "Chose ₹ \\(84\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers of the story.",
        "remediation": "\\(8 × 76 = 608\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:r7-C",
        "description": "Chose ₹ \\(684\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied by one tube too many, \\(9 × 76 = 684\\) instead of \\(8 × 76 = 608\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-COUNT:r7-D",
        "description": "Chose ₹ \\(616\\)",
        "rootCause": "Counting Off-By-One — That counts the groups right but puts one item too many in each group.",
        "remediation": "\\(8 × 76 = 608\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "question": "\\(8\\) egg trays are shown, each holding one dozen \\((12)\\) eggs. How many eggs in all?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 468 194\" width=\"468\" height=\"194\" role=\"img\" aria-label=\"groups: 8 rings each labelled 12\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>groups: 8 rings each labelled 12</title>\n<rect width=\"468\" height=\"194\" rx=\"10\" fill=\"#effcf7\"/>\n<ellipse class=\"ring\" cx=\"66\" cy=\"54\" rx=\"44\" ry=\"32\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<text x=\"66\" y=\"62\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#103a3a\">12</text>\n<ellipse class=\"ring\" cx=\"178\" cy=\"54\" rx=\"44\" ry=\"32\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<text x=\"178\" y=\"62\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#103a3a\">12</text>\n<ellipse class=\"ring\" cx=\"290\" cy=\"54\" rx=\"44\" ry=\"32\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<text x=\"290\" y=\"62\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#103a3a\">12</text>\n<ellipse class=\"ring\" cx=\"402\" cy=\"54\" rx=\"44\" ry=\"32\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<text x=\"402\" y=\"62\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#103a3a\">12</text>\n<ellipse class=\"ring\" cx=\"66\" cy=\"140\" rx=\"44\" ry=\"32\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<text x=\"66\" y=\"148\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#103a3a\">12</text>\n<ellipse class=\"ring\" cx=\"178\" cy=\"140\" rx=\"44\" ry=\"32\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<text x=\"178\" y=\"148\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#103a3a\">12</text>\n<ellipse class=\"ring\" cx=\"290\" cy=\"140\" rx=\"44\" ry=\"32\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<text x=\"290\" y=\"148\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#103a3a\">12</text>\n<ellipse class=\"ring\" cx=\"402\" cy=\"140\" rx=\"44\" ry=\"32\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<text x=\"402\" y=\"148\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#103a3a\">12</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(84\\)",
        "correct": false,
        "feedback": "Chose \\(84\\). Counted one tray too few, \\(7 × 12 = 84\\) instead of \\(8 × 12 = 96\\).",
        "misconceptionId": "G4-COUNT:r8-A"
      },
      {
        "text": "\\(106\\)",
        "correct": false,
        "feedback": "Chose \\(106\\). Carried \\(2\\) instead of \\(1\\) out of \\(2 × 8 = 16\\), so the tens gave \\(8 + 2 = 10\\) and the answer read \\(106\\) instead of \\(96\\).",
        "misconceptionId": "G4-CARRY:r8-B"
      },
      {
        "text": "\\(96\\)",
        "correct": true,
        "feedback": "Correct. \\(8\\) dozen is \\(8 × 12 = 96\\)."
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). That adds \\(12\\) instead of multiplying by it. \\(8\\) dozen is \\(8 × 12 = 96\\).",
        "misconceptionId": "G4-OPSWAP:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting in dozens.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:r8-A",
        "description": "Chose \\(84\\)",
        "rootCause": "Counting Off-By-One — Counted one tray too few, \\(7 × 12 = 84\\) instead of \\(8 × 12 = 96\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G4-CARRY:r8-B",
        "description": "Chose \\(106\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Carried \\(2\\) instead of \\(1\\) out of \\(2 × 8 = 16\\), so the tens gave \\(8 + 2 = 10\\) and the answer read \\(106\\) instead of \\(96\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G4-OPSWAP:r8-D",
        "description": "Chose \\(20\\)",
        "rootCause": "Wrong Operation Substituted — That adds \\(12\\) instead of multiplying by it.",
        "remediation": "\\(8\\) dozen is \\(8 × 12 = 96\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C4",
    "clusterName": "Division",
    "question": "A box of \\(98\\) pencils is shared equally among \\(7\\) packets. How many in each?",
    "options": [
      {
        "text": "\\(14\\)",
        "correct": true,
        "feedback": "Correct. \\(98 ÷ 7 = 14\\): divide place by place, carrying each leftover."
      },
      {
        "text": "\\(140\\)",
        "correct": false,
        "feedback": "Chose \\(140\\). Carried the division one place too far, writing a \\(0\\) after the \\(14\\) as if the total were \\(980\\).",
        "misconceptionId": "G4-CARRY:r9-B"
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). That recalls one table fact wrongly at one step. \\(98 ÷ 7 = 14\\): divide place by place, carrying each leftover.",
        "misconceptionId": "G4-TABLES:r9-C"
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). That counts one group too few at the last step. \\(98 ÷ 7 = 14\\): divide place by place, carrying each leftover.",
        "misconceptionId": "G4-STEPCOUNT:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for dividing by one digit with the short method.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:r9-B",
        "description": "Chose \\(140\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Carried the division one place too far, writing a \\(0\\) after the \\(14\\) as if the total were \\(980\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G4-TABLES:r9-C",
        "description": "Chose \\(24\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That recalls one table fact wrongly at one step.",
        "remediation": "\\(98 ÷ 7 = 14\\): divide place by place, carrying each leftover."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:r9-D",
        "description": "Chose \\(13\\)",
        "rootCause": "Counting Pattern Step Misapplied — That counts one group too few at the last step.",
        "remediation": "\\(98 ÷ 7 = 14\\): divide place by place, carrying each leftover."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "One shirt button card costs ₹ \\(29\\). A shop bill lists \\(9\\) cards. What is the bill?",
    "options": [
      {
        "text": "₹ \\(38\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(38\\). That adds the two numbers. \\(29 × 9 = 261\\), working right to left and carrying between columns.",
        "misconceptionId": "G4-WRONGOP:r10-A"
      },
      {
        "text": "₹ \\(181\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(181\\). That leaves out a carry between columns. \\(29 × 9 = 261\\), working right to left and carrying between columns.",
        "misconceptionId": "G4-CARRY:r10-B"
      },
      {
        "text": "₹ \\(341\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(341\\). That adds one carry twice. \\(29 × 9 = 261\\), working right to left and carrying between columns.",
        "misconceptionId": "G4-CARRY:r10-C"
      },
      {
        "text": "₹ \\(261\\)",
        "correct": true,
        "feedback": "Correct. \\(29 × 9 = 261\\), working right to left and carrying between columns."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying by one digit with the column method.",
    "forward": "In Chapter 12 the column method sits inside problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r10-A",
        "description": "Chose ₹ \\(38\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers.",
        "remediation": "\\(29 × 9 = 261\\), working right to left and carrying between columns."
      },
      {
        "misconceptionId": "G4-CARRY:r10-B",
        "description": "Chose ₹ \\(181\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That leaves out a carry between columns.",
        "remediation": "\\(29 × 9 = 261\\), working right to left and carrying between columns."
      },
      {
        "misconceptionId": "G4-CARRY:r10-C",
        "description": "Chose ₹ \\(341\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That adds one carry twice.",
        "remediation": "\\(29 × 9 = 261\\), working right to left and carrying between columns."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "question": "Bhavna counts \\(6\\) stacks of \\(11\\) bricks by doubling then trebling. What is the count?",
    "options": [
      {
        "text": "\\(44\\)",
        "correct": false,
        "feedback": "Chose \\(44\\). Doubled again at the second step instead of trebling, \\(11 × 2 = 22\\) and \\(22 × 2 = 44\\) instead of \\(22 × 3 = 66\\).",
        "misconceptionId": "G4-STEPCOUNT:r11-A"
      },
      {
        "text": "\\(69\\)",
        "correct": false,
        "feedback": "Chose \\(69\\). Took \\(11 × 2\\) as \\(23\\) and trebled that, \\(23 × 3 = 69\\) instead of \\(22 × 3 = 66\\).",
        "misconceptionId": "G4-TABLES:r11-B"
      },
      {
        "text": "\\(66\\)",
        "correct": true,
        "feedback": "Correct. \\(11 × 2 = 22\\), then × \\(3\\) gives \\(66\\)."
      },
      {
        "text": "\\(25\\)",
        "correct": false,
        "feedback": "Chose \\(25\\). That adds the second factor instead of multiplying by it. \\(11 × 2 = 22\\), then × \\(3\\) gives \\(66\\).",
        "misconceptionId": "G4-OPSWAP:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying in easy steps through factors.",
    "forward": "In Chapter 4 the factors you use here are listed for every number.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:r11-A",
        "description": "Chose \\(44\\)",
        "rootCause": "Counting Pattern Step Misapplied — Doubled again at the second step instead of trebling, \\(11 × 2 = 22\\) and \\(22 × 2 = 44\\) instead of \\(22 × 3 = 66\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-TABLES:r11-B",
        "description": "Chose \\(69\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(11 × 2\\) as \\(23\\) and trebled that, \\(23 × 3 = 69\\) instead of \\(22 × 3 = 66\\).",
        "remediation": "Say the table fact slowly or count up in the table, then check it with the inverse."
      },
      {
        "misconceptionId": "G4-OPSWAP:r11-D",
        "description": "Chose \\(25\\)",
        "rootCause": "Wrong Operation Substituted — That adds the second factor instead of multiplying by it.",
        "remediation": "\\(11 × 2 = 22\\), then × \\(3\\) gives \\(66\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "Some rows of \\(8\\) chairs make \\(40\\) chairs in all. How many rows are there?",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). That writes one digit of the working wrongly, so the answer is out by a little. \\(40 ÷ 8 = 5\\), because \\(8 × 5 = 40\\).",
        "misconceptionId": "G4-TABLES:r12-A"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Copied the total instead of dividing it, when \\(40 ÷ 8 = 5\\).",
        "misconceptionId": "G4-OPSWAP:r12-B"
      },
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. \\(40 ÷ 8 = 5\\), because \\(8 × 5 = 40\\)."
      },
      {
        "text": "\\(32\\)",
        "correct": false,
        "feedback": "Chose \\(32\\). That takes the known factor away instead of dividing by it. \\(40 ÷ 8 = 5\\), because \\(8 × 5 = 40\\).",
        "misconceptionId": "G4-OPSWAP:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the missing number in a multiplication sentence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:r12-A",
        "description": "Chose \\(7\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That writes one digit of the working wrongly, so the answer is out by a little.",
        "remediation": "\\(40 ÷ 8 = 5\\), because \\(8 × 5 = 40\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:r12-B",
        "description": "Chose \\(40\\)",
        "rootCause": "Wrong Operation Substituted — Copied the total instead of dividing it, when \\(40 ÷ 8 = 5\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-OPSWAP:r12-D",
        "description": "Chose \\(32\\)",
        "rootCause": "Wrong Operation Substituted — That takes the known factor away instead of dividing by it.",
        "remediation": "\\(40 ÷ 8 = 5\\), because \\(8 × 5 = 40\\)."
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
  title: "Multiplication and Division — Core Fluency",
  subtitle: "Grade 4 · Level 1 · Core Fluency",
  description: "Table facts and what multiplying means, written multiplication, quick strategies and estimating, division with and without remainders, and problems in context — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: the tables and what multiplying means, written multiplication, quick strategies, division that shares out exactly, problems in context, and reasoning about mixed problems. Write your working on paper before you choose. A box like □ stands for a number that is missing: work out what belongs there.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
