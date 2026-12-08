// Multiplication and Division — Grade 4, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch03-multiplication-division-level-2.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch3MultiplicationDivisionL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-3-multiplication-division";
const CHAPTER_NAME = "Multiplication and Division";
const LEVEL = 2;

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
    "question": "What is \\(17 + 17 + 17 + 17 + 17\\)?",
    "options": [
      {
        "text": "\\(85\\)",
        "correct": true,
        "feedback": "Correct. \\(5\\) groups of \\(17\\) make \\(5 × 17 = 85\\)."
      },
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). That adds the two numbers of the sentence. \\(5\\) groups of \\(17\\) make \\(5 × 17 = 85\\).",
        "misconceptionId": "G4-WRONGOP:w1-B"
      },
      {
        "text": "\\(95\\)",
        "correct": false,
        "feedback": "Chose \\(95\\). Carried \\(4\\) instead of \\(3\\) out of \\(5 × 7 = 35\\), so the tens gave \\(5 + 4 = 9\\) and the total read \\(95\\) instead of \\(85\\).",
        "misconceptionId": "G4-CARRY:w1-C"
      },
      {
        "text": "\\(102\\)",
        "correct": false,
        "feedback": "Chose \\(102\\). That counts one of the equal addends twice over. \\(5\\) groups of \\(17\\) make \\(5 × 17 = 85\\).",
        "misconceptionId": "G4-DOUBLE:w1-D"
      }
    ],
    "retryHint": "Count the equal groups, then multiply the size of one group by how many there are.",
    "backward": "Adding the same number again and again, from earlier years.",
    "forward": "In Chapter 4 these tables lead to factors and multiples.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:w1-B",
        "description": "Chose \\(22\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers of the sentence.",
        "remediation": "\\(5\\) groups of \\(17\\) make \\(5 × 17 = 85\\)."
      },
      {
        "misconceptionId": "G4-CARRY:w1-C",
        "description": "Chose \\(95\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Carried \\(4\\) instead of \\(3\\) out of \\(5 × 7 = 35\\), so the tens gave \\(5 + 4 = 9\\) and the total read \\(95\\) instead of \\(85\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G4-DOUBLE:w1-D",
        "description": "Chose \\(102\\)",
        "rootCause": "Number Counted Twice or Left Out — That counts one of the equal addends twice over.",
        "remediation": "\\(5\\) groups of \\(17\\) make \\(5 × 17 = 85\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Division",
    "question": "Divide \\(24\\) by \\(6\\).",
    "options": [
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). That uses the fact one row off, so the answer is one off. \\(6 × 4 = 24\\), so \\(24 ÷ 6 = 4\\).",
        "misconceptionId": "G4-TABLES:w2-A"
      },
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 4 = 24\\), so \\(24 ÷ 6 = 4\\)."
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). That subtracts the divisor once instead of dividing. \\(6 × 4 = 24\\), so \\(24 ÷ 6 = 4\\).",
        "misconceptionId": "G4-OPSWAP:w2-C"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). That gives the divisor itself back from the fact family. \\(6 × 4 = 24\\), so \\(24 ÷ 6 = 4\\).",
        "misconceptionId": "G4-FACTFAMILY:w2-D"
      }
    ],
    "retryHint": "Ask which number times the divisor makes the total.",
    "backward": "The multiplication tables up to \\(10\\), from earlier years.",
    "forward": "In Chapter 5 a division fact gives a part of a quantity.",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:w2-A",
        "description": "Chose \\(5\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That uses the fact one row off, so the answer is one off.",
        "remediation": "\\(6 × 4 = 24\\), so \\(24 ÷ 6 = 4\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:w2-C",
        "description": "Chose \\(18\\)",
        "rootCause": "Wrong Operation Substituted — That subtracts the divisor once instead of dividing.",
        "remediation": "\\(6 × 4 = 24\\), so \\(24 ÷ 6 = 4\\)."
      },
      {
        "misconceptionId": "G4-FACTFAMILY:w2-D",
        "description": "Chose \\(6\\)",
        "rootCause": "Wrong Inverse Fact Used (Fact Family) — That gives the divisor itself back from the fact family.",
        "remediation": "\\(6 × 4 = 24\\), so \\(24 ÷ 6 = 4\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "Work out \\(68 × 5\\) by multiplying the tens and the ones separately and adding.",
    "options": [
      {
        "text": "\\(308\\)",
        "correct": false,
        "feedback": "Chose \\(308\\). That keeps one part whole instead of multiplying it, then puts the two together. \\(60 × 5 = 300\\) and \\(8 × 5 = 40\\); together \\(340\\).",
        "misconceptionId": "G4-OPSWAP:w3-A"
      },
      {
        "text": "\\(350\\)",
        "correct": false,
        "feedback": "Chose \\(350\\). Rounded \\(68\\) up to \\(70\\) and multiplied that, \\(70 × 5 = 350\\) instead of \\(60 × 5 + 8 × 5 = 340\\).",
        "misconceptionId": "G4-ROUND:w3-B"
      },
      {
        "text": "\\(340\\)",
        "correct": true,
        "feedback": "Correct. \\(60 × 5 = 300\\) and \\(8 × 5 = 40\\); together \\(340\\)."
      },
      {
        "text": "\\(300\\)",
        "correct": false,
        "feedback": "Chose \\(300\\). That leaves the ones part out of the split. \\(60 × 5 = 300\\) and \\(8 × 5 = 40\\); together \\(340\\).",
        "misconceptionId": "G4-SPLIT:w3-D"
      }
    ],
    "retryHint": "Break the number by place, multiply each piece, then add the pieces.",
    "backward": "Breaking a number into hundreds, tens and ones, from earlier years.",
    "forward": "In Chapter 12 splitting by place is one of the steps you choose between.",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:w3-A",
        "description": "Chose \\(308\\)",
        "rootCause": "Wrong Operation Substituted — That keeps one part whole instead of multiplying it, then puts the two together.",
        "remediation": "\\(60 × 5 = 300\\) and \\(8 × 5 = 40\\); together \\(340\\)."
      },
      {
        "misconceptionId": "G4-ROUND:w3-B",
        "description": "Chose \\(350\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(68\\) up to \\(70\\) and multiplied that, \\(70 × 5 = 350\\) instead of \\(60 × 5 + 8 × 5 = 340\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-SPLIT:w3-D",
        "description": "Chose \\(300\\)",
        "rootCause": "Partial Product Missed or Misplaced — That leaves the ones part out of the split.",
        "remediation": "\\(60 × 5 = 300\\) and \\(8 × 5 = 40\\); together \\(340\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "Each of \\(5\\) shelves holds \\(31\\) tins. How many tins are there?",
    "options": [
      {
        "text": "\\(155\\)",
        "correct": true,
        "feedback": "Correct. \\(5 × 31 = 155\\)."
      },
      {
        "text": "\\(165\\)",
        "correct": false,
        "feedback": "Chose \\(165\\). Carried a one into the tens that the ones column never makes, writing \\(5 × 3 = 15\\) as \\(16\\) tens and giving \\(165\\) instead of \\(155\\).",
        "misconceptionId": "G4-CARRY:w4-B"
      },
      {
        "text": "\\(160\\)",
        "correct": false,
        "feedback": "Chose \\(160\\). That counts the groups right but puts one item too many in each group. \\(5 × 31 = 155\\).",
        "misconceptionId": "G4-COUNT:w4-C"
      },
      {
        "text": "\\(186\\)",
        "correct": false,
        "feedback": "Chose \\(186\\). Multiplied by one shelf too many, \\(6 × 31 = 186\\) instead of \\(5 × 31 = 155\\).",
        "misconceptionId": "G4-WRONGOP:w4-D"
      }
    ],
    "retryHint": "Multiply the number of groups by the size of one group.",
    "backward": "Adding the same number again and again, from earlier years.",
    "forward": "In Chapter 12 these stories grow into problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:w4-B",
        "description": "Chose \\(165\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Carried a one into the tens that the ones column never makes, writing \\(5 × 3 = 15\\) as \\(16\\) tens and giving \\(165\\) instead of \\(155\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G4-COUNT:w4-C",
        "description": "Chose \\(160\\)",
        "rootCause": "Counting Off-By-One — That counts the groups right but puts one item too many in each group.",
        "remediation": "\\(5 × 31 = 155\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:w4-D",
        "description": "Chose \\(186\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied by one shelf too many, \\(6 × 31 = 186\\) instead of \\(5 × 31 = 155\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "question": "Find half of \\(200\\).",
    "options": [
      {
        "text": "\\(1000\\)",
        "correct": false,
        "feedback": "Chose \\(1000\\). Multiplied by \\(5\\) instead of halving, \\(200 × 5 = 1000\\) instead of \\(200 ÷ 2 = 100\\).",
        "misconceptionId": "G4-OPSWAP:w5-A"
      },
      {
        "text": "\\(100\\)",
        "correct": true,
        "feedback": "Correct. Half of \\(200\\) is \\(100\\)."
      },
      {
        "text": "\\(400\\)",
        "correct": false,
        "feedback": "Chose \\(400\\). Doubled \\(200\\) instead of halving it, \\(200 × 2 = 400\\). Half of \\(200\\) is \\(100\\).",
        "misconceptionId": "G4-OPSWAP:w5-C"
      },
      {
        "text": "\\(110\\)",
        "correct": false,
        "feedback": "Chose \\(110\\). That gets one place wrong in the doubling or halving, so the answer is out by a little. Half of \\(200\\) is \\(100\\).",
        "misconceptionId": "G4-OTHER:w5-D"
      }
    ],
    "retryHint": "Work place by place and regroup: doubling can carry, halving can leave a ten to share.",
    "backward": "Doubles and halves of small numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:w5-A",
        "description": "Chose \\(1000\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied by \\(5\\) instead of halving, \\(200 × 5 = 1000\\) instead of \\(200 ÷ 2 = 100\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-OPSWAP:w5-C",
        "description": "Chose \\(400\\)",
        "rootCause": "Wrong Operation Substituted — Doubled \\(200\\) instead of halving it, \\(200 × 2 = 400\\).",
        "remediation": "Half of \\(200\\) is \\(100\\)."
      },
      {
        "misconceptionId": "G4-OTHER:w5-D",
        "description": "Chose \\(110\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That gets one place wrong in the doubling or halving, so the answer is out by a little.",
        "remediation": "Half of \\(200\\) is \\(100\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "\\(27 ÷ 3 = 9\\). Which multiplication belongs to the same fact family?",
    "options": [
      {
        "text": "\\(3 × 9 = 27\\)",
        "correct": true,
        "feedback": "Correct. The family of \\(3\\), \\(9\\) and \\(27\\): \\(3 × 9 = 27\\), \\(27 ÷ 3 = 9\\), \\(27 ÷ 9 = 3\\)."
      },
      {
        "text": "\\(27 × 3 = 9\\)",
        "correct": false,
        "feedback": "Chose \\(27 × 3 = 9\\). That is a sentence that puts the product where a factor belongs. The family of \\(3\\), \\(9\\) and \\(27\\): \\(3 × 9 = 27\\), \\(27 ÷ 3 = 9\\), \\(27 ÷ 9 = 3\\).",
        "misconceptionId": "G4-FACTFAMILY:w6-B"
      },
      {
        "text": "\\(4 × 9 = 36\\)",
        "correct": false,
        "feedback": "Chose \\(4 × 9 = 36\\). That is a sentence one table row off. The family of \\(3\\), \\(9\\) and \\(27\\): \\(3 × 9 = 27\\), \\(27 ÷ 3 = 9\\), \\(27 ÷ 9 = 3\\).",
        "misconceptionId": "G4-TABLES:w6-C"
      },
      {
        "text": "\\(3 × 8 = 27\\)",
        "correct": false,
        "feedback": "Chose \\(3 × 8 = 27\\). That is a sentence with the right numbers that is not true. The family of \\(3\\), \\(9\\) and \\(27\\): \\(3 × 9 = 27\\), \\(27 ÷ 3 = 9\\), \\(27 ÷ 9 = 3\\).",
        "misconceptionId": "G4-FACTFAMILY:w6-D"
      }
    ],
    "retryHint": "A family keeps the same three numbers: \\(3 × 9 = 27\\), \\(27 ÷ 3 = 9\\), \\(27 ÷ 9 = 3\\).",
    "backward": "Fact families for addition and subtraction, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FACTFAMILY:w6-B",
        "description": "Chose \\(27 × 3 = 9\\)",
        "rootCause": "Wrong Inverse Fact Used (Fact Family) — That is a sentence that puts the product where a factor belongs.",
        "remediation": "The family of \\(3\\), \\(9\\) and \\(27\\): \\(3 × 9 = 27\\), \\(27 ÷ 3 = 9\\), \\(27 ÷ 9 = 3\\)."
      },
      {
        "misconceptionId": "G4-TABLES:w6-C",
        "description": "Chose \\(4 × 9 = 36\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That is a sentence one table row off.",
        "remediation": "The family of \\(3\\), \\(9\\) and \\(27\\): \\(3 × 9 = 27\\), \\(27 ÷ 3 = 9\\), \\(27 ÷ 9 = 3\\)."
      },
      {
        "misconceptionId": "G4-FACTFAMILY:w6-D",
        "description": "Chose \\(3 × 8 = 27\\)",
        "rootCause": "Wrong Inverse Fact Used (Fact Family) — That is a sentence with the right numbers that is not true.",
        "remediation": "The family of \\(3\\), \\(9\\) and \\(27\\): \\(3 × 9 = 27\\), \\(27 ÷ 3 = 9\\), \\(27 ÷ 9 = 3\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Division",
    "question": "Given \\(8 × 26 = 208\\), what is \\(208 ÷ 8\\)?",
    "options": [
      {
        "text": "\\(216\\)",
        "correct": false,
        "feedback": "Chose \\(216\\). Added the divisor to the product instead of dividing by it, \\(208 + 8 = 216\\) instead of \\(208 ÷ 8 = 26\\).",
        "misconceptionId": "G4-OPSWAP:w7-A"
      },
      {
        "text": "\\(26\\)",
        "correct": true,
        "feedback": "Correct. \\(8 × 26 = 208\\) read backwards gives \\(208 ÷ 8 = 26\\)."
      },
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). That uses the fact one row off. \\(8 × 26 = 208\\) read backwards gives \\(208 ÷ 8 = 26\\).",
        "misconceptionId": "G4-TABLES:w7-C"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). That gives a number of the fact that the division does not ask for. \\(8 × 26 = 208\\) read backwards gives \\(208 ÷ 8 = 26\\).",
        "misconceptionId": "G4-FACTFAMILY:w7-D"
      }
    ],
    "retryHint": "The fact you are given has the answer in it: read it backwards.",
    "backward": "Checking an answer by the inverse, from Ch2.",
    "forward": "In Chapter 5 the inverse links sharing to parts of a quantity.",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:w7-A",
        "description": "Chose \\(216\\)",
        "rootCause": "Wrong Operation Substituted — Added the divisor to the product instead of dividing by it, \\(208 + 8 = 216\\) instead of \\(208 ÷ 8 = 26\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-TABLES:w7-C",
        "description": "Chose \\(27\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That uses the fact one row off.",
        "remediation": "\\(8 × 26 = 208\\) read backwards gives \\(208 ÷ 8 = 26\\)."
      },
      {
        "misconceptionId": "G4-FACTFAMILY:w7-D",
        "description": "Chose \\(8\\)",
        "rootCause": "Wrong Inverse Fact Used (Fact Family) — That gives a number of the fact that the division does not ask for.",
        "remediation": "\\(8 × 26 = 208\\) read backwards gives \\(208 ÷ 8 = 26\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "\\(3\\) uniform badges at ₹ \\(17\\) each are paid for with a ₹ \\(100\\) note. How much change comes back?",
    "options": [
      {
        "text": "₹ \\(39\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(39\\). Carried \\(3\\) instead of \\(2\\) in \\(3 × 17\\), making the cost \\(61\\), and \\(100 − 61 = 39\\) instead of \\(100 − 51 = 49\\).",
        "misconceptionId": "G4-CARRY:w8-A"
      },
      {
        "text": "₹ \\(51\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(51\\). That works the cost and gives that as the change. \\(3\\) × ₹ \\(17\\) = ₹ \\(51\\), and ₹ \\(100\\) − ₹ \\(51\\) = ₹ \\(49\\).",
        "misconceptionId": "G4-OTHER:w8-B"
      },
      {
        "text": "₹ \\(151\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(151\\). That adds the price and the note instead of taking one from the other. \\(3\\) × ₹ \\(17\\) = ₹ \\(51\\), and ₹ \\(100\\) − ₹ \\(51\\) = ₹ \\(49\\).",
        "misconceptionId": "G4-WRONGOP:w8-C"
      },
      {
        "text": "₹ \\(49\\)",
        "correct": true,
        "feedback": "Correct. \\(3\\) × ₹ \\(17\\) = ₹ \\(51\\), and ₹ \\(100\\) − ₹ \\(51\\) = ₹ \\(49\\)."
      }
    ],
    "retryHint": "Work the cost first, then take it away from the note.",
    "backward": "Taking away in columns, from Ch2.",
    "forward": "In Chapter 12 money problems join all four operations.",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:w8-A",
        "description": "Chose ₹ \\(39\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Carried \\(3\\) instead of \\(2\\) in \\(3 × 17\\), making the cost \\(61\\), and \\(100 − 61 = 39\\) instead of \\(100 − 51 = 49\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G4-OTHER:w8-B",
        "description": "Chose ₹ \\(51\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That works the cost and gives that as the change.",
        "remediation": "\\(3\\) × ₹ \\(17\\) = ₹ \\(51\\), and ₹ \\(100\\) − ₹ \\(51\\) = ₹ \\(49\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:w8-C",
        "description": "Chose ₹ \\(151\\)",
        "rootCause": "Wrong Operation Substituted — That adds the price and the note instead of taking one from the other.",
        "remediation": "\\(3\\) × ₹ \\(17\\) = ₹ \\(51\\), and ₹ \\(100\\) − ₹ \\(51\\) = ₹ \\(49\\)."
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
    "question": "To check the division \\(189 ÷ 9 = 21\\), which working should be used?",
    "options": [
      {
        "text": "Work out \\(9 × 21\\) and compare with \\(189\\)",
        "correct": true,
        "feedback": "Correct. \\(9 × 21 = 189\\), which matches the starting number."
      },
      {
        "text": "Work out \\(21 + 9\\) and compare with \\(189\\)",
        "correct": false,
        "feedback": "Chose \"Work out \\(21 + 9\\) and compare with \\(189\\)\". That adds the divisor to the answer instead of multiplying by it. \\(9 × 21 = 189\\), which matches the starting number.",
        "misconceptionId": "G4-OPSWAP:d1-B"
      },
      {
        "text": "Work out \\(9 × 189\\) and compare with \\(21\\)",
        "correct": false,
        "feedback": "Chose \"Work out \\(9 × 189\\) and compare with \\(21\\)\". That multiplies by the starting number instead of the answer. \\(9 × 21 = 189\\), which matches the starting number.",
        "misconceptionId": "G4-WRONGOP:d1-C"
      },
      {
        "text": "Work out \\(21 ÷ 9\\) and compare with \\(189\\)",
        "correct": false,
        "feedback": "Chose \"Work out \\(21 ÷ 9\\) and compare with \\(189\\)\". That divides again, and the wrong way round, instead of multiplying back. \\(9 × 21 = 189\\), which matches the starting number.",
        "misconceptionId": "G4-OPSWAP:d1-D"
      }
    ],
    "backward": "Checking an answer by the inverse, from Ch2.",
    "forward": "In Chapter 5 equal sharing leads to finding parts of quantities.",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:d1-B",
        "description": "Chose Work out \\(21 + 9\\) and compare with \\(189\\)",
        "rootCause": "Wrong Operation Substituted — That adds the divisor to the answer instead of multiplying by it.",
        "remediation": "\\(9 × 21 = 189\\), which matches the starting number."
      },
      {
        "misconceptionId": "G4-WRONGOP:d1-C",
        "description": "Chose Work out \\(9 × 189\\) and compare with \\(21\\)",
        "rootCause": "Wrong Operation Substituted — That multiplies by the starting number instead of the answer.",
        "remediation": "\\(9 × 21 = 189\\), which matches the starting number."
      },
      {
        "misconceptionId": "G4-OPSWAP:d1-D",
        "description": "Chose Work out \\(21 ÷ 9\\) and compare with \\(189\\)",
        "rootCause": "Wrong Operation Substituted — That divides again, and the wrong way round, instead of multiplying back.",
        "remediation": "\\(9 × 21 = 189\\), which matches the starting number."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "question": "\\(50\\) is the product of which pair? Neither number is \\(1\\).",
    "options": [
      {
        "text": "\\(6\\) and \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) and \\(9\\). That takes one number of the pair up and the other down, which changes the product. \\(5 × 10 = 50\\), and no other pair between \\(2\\) and \\(12\\) makes \\(50\\).",
        "misconceptionId": "G4-PAIRS:d2-A"
      },
      {
        "text": "\\(6\\) and \\(11\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) and \\(11\\). That takes both numbers of the pair one step up, so the product is too big. \\(5 × 10 = 50\\), and no other pair between \\(2\\) and \\(12\\) makes \\(50\\).",
        "misconceptionId": "G4-STEPCOUNT:d2-B"
      },
      {
        "text": "\\(5\\) and \\(10\\)",
        "correct": true,
        "feedback": "Correct. \\(5 × 10 = 50\\), and no other pair between \\(2\\) and \\(12\\) makes \\(50\\)."
      },
      {
        "text": "\\(30\\) and \\(20\\)",
        "correct": false,
        "feedback": "Chose \\(30\\) and \\(20\\). That picks a pair that adds to the number instead of multiplying to it. \\(5 × 10 = 50\\), and no other pair between \\(2\\) and \\(12\\) makes \\(50\\).",
        "misconceptionId": "G4-OPSWAP:d2-D"
      }
    ],
    "backward": "The multiplication tables up to \\(10\\), from earlier years.",
    "forward": "In Chapter 4 a pair like this is called a factor pair.",
    "misconceptions": [
      {
        "misconceptionId": "G4-PAIRS:d2-A",
        "description": "Chose \\(6\\) and \\(9\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That takes one number of the pair up and the other down, which changes the product.",
        "remediation": "\\(5 × 10 = 50\\), and no other pair between \\(2\\) and \\(12\\) makes \\(50\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d2-B",
        "description": "Chose \\(6\\) and \\(11\\)",
        "rootCause": "Counting Pattern Step Misapplied — That takes both numbers of the pair one step up, so the product is too big.",
        "remediation": "\\(5 × 10 = 50\\), and no other pair between \\(2\\) and \\(12\\) makes \\(50\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:d2-D",
        "description": "Chose \\(30\\) and \\(20\\)",
        "rootCause": "Wrong Operation Substituted — That picks a pair that adds to the number instead of multiplying to it.",
        "remediation": "\\(5 × 10 = 50\\), and no other pair between \\(2\\) and \\(12\\) makes \\(50\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "\\(8\\) tiffin boxes of \\(3\\) laddus stand beside \\(6\\) boxes of \\(6\\). Which group has more laddus?",
    "options": [
      {
        "text": "The two products are equal",
        "correct": false,
        "feedback": "Chose \"The two products are equal\". That calls the two products equal after a slip in one of them. \\(8 × 3 = 24\\) and \\(6 × 6 = 36\\).",
        "misconceptionId": "G4-ARITH:d3-A"
      },
      {
        "text": "\\(6 × 6\\) is greater: it makes \\(36\\) against \\(24\\)",
        "correct": true,
        "feedback": "Correct. \\(8 × 3 = 24\\) and \\(6 × 6 = 36\\)."
      },
      {
        "text": "\\(8 × 3\\) is greater: it makes \\(39\\)",
        "correct": false,
        "feedback": "Chose \\(8 × 3\\) is greater: it makes \\(39\\). That works out one side and guesses the other. \\(8 × 3 = 24\\) and \\(6 × 6 = 36\\).",
        "misconceptionId": "G4-ARITH:d3-C"
      },
      {
        "text": "\\(8 × 3\\) is greater, because \\(8\\) is the biggest number there",
        "correct": false,
        "feedback": "Chose \\(8 × 3\\) is greater, because \\(8\\) is the biggest number there. That picks the side holding the single biggest number, without working out either product. \\(8 × 3 = 24\\) and \\(6 × 6 = 36\\).",
        "misconceptionId": "G4-INCOMPLETE:d3-D"
      }
    ],
    "backward": "Comparing and ordering numbers by place value, from Ch1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ARITH:d3-A",
        "description": "Chose The two products are equal",
        "rootCause": "Computation Error — That calls the two products equal after a slip in one of them.",
        "remediation": "\\(8 × 3 = 24\\) and \\(6 × 6 = 36\\)."
      },
      {
        "misconceptionId": "G4-ARITH:d3-C",
        "description": "Chose \\(8 × 3\\) is greater: it makes \\(39\\)",
        "rootCause": "Computation Error — That works out one side and guesses the other.",
        "remediation": "\\(8 × 3 = 24\\) and \\(6 × 6 = 36\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d3-D",
        "description": "Chose \\(8 × 3\\) is greater, because \\(8\\) is the biggest number there",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That picks the side holding the single biggest number, without working out either product.",
        "remediation": "\\(8 × 3 = 24\\) and \\(6 × 6 = 36\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "A temple festival stall sells \\(3\\) garlands for ₹ \\(48\\). What do \\(6\\) garlands cost?",
    "options": [
      {
        "text": "₹ \\(96\\)",
        "correct": true,
        "feedback": "Correct. One costs ₹ \\(48 ÷ 3\\) = ₹ \\(16\\), so \\(6\\) cost \\(6\\) × ₹ \\(16\\) = ₹ \\(96\\)."
      },
      {
        "text": "₹ \\(288\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(288\\). That multiplies the total given by the new count without finding one item first. One costs ₹ \\(48 ÷ 3\\) = ₹ \\(16\\), so \\(6\\) cost \\(6\\) × ₹ \\(16\\) = ₹ \\(96\\).",
        "misconceptionId": "G4-MULTIPLES:d4-B"
      },
      {
        "text": "₹ \\(8\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(8\\). That divides the wrong pair of numbers. One costs ₹ \\(48 ÷ 3\\) = ₹ \\(16\\), so \\(6\\) cost \\(6\\) × ₹ \\(16\\) = ₹ \\(96\\).",
        "misconceptionId": "G4-PAIRS:d4-C"
      },
      {
        "text": "₹ \\(108\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(108\\). Took \\(48 ÷ 3\\) as \\(18\\) and multiplied that, \\(6 × 18 = 108\\) instead of \\(6 × 16 = 96\\).",
        "misconceptionId": "G4-TABLES:d4-D"
      }
    ],
    "backward": "Working with money in whole rupees, from earlier years.",
    "forward": "In Chapter 12 rates appear inside multi-step problems.",
    "misconceptions": [
      {
        "misconceptionId": "G4-MULTIPLES:d4-B",
        "description": "Chose ₹ \\(288\\)",
        "rootCause": "Multiple Missed When Counting in a Table — That multiplies the total given by the new count without finding one item first.",
        "remediation": "One costs ₹ \\(48 ÷ 3\\) = ₹ \\(16\\), so \\(6\\) cost \\(6\\) × ₹ \\(16\\) = ₹ \\(96\\)."
      },
      {
        "misconceptionId": "G4-PAIRS:d4-C",
        "description": "Chose ₹ \\(8\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That divides the wrong pair of numbers.",
        "remediation": "One costs ₹ \\(48 ÷ 3\\) = ₹ \\(16\\), so \\(6\\) cost \\(6\\) × ₹ \\(16\\) = ₹ \\(96\\)."
      },
      {
        "misconceptionId": "G4-TABLES:d4-D",
        "description": "Chose ₹ \\(108\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(48 ÷ 3\\) as \\(18\\) and multiplied that, \\(6 × 18 = 108\\) instead of \\(6 × 16 = 96\\).",
        "remediation": "Say the table fact slowly or count up in the table, then check it with the inverse."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "Kavya finds \\(23 × 7\\) in columns, ones first. Step 1: starting at the ones, \\(3\\) times \\(7\\) is written as \\(21\\); Step 2: moving left, \\(2\\) times \\(7\\) is written as \\(14\\); Step 3: \\(141\\) is written as the product. Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 2: the carry \\(2\\) from the ones is left out: the tens give \\(14 + 2 = 16\\)."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Reads the final \\(141\\) against the true product \\(161\\) and blames the last line. Step 3 writes down exactly what Steps \\(1\\) and \\(2\\) produced; the first mistake is Step 2, where \\(2 × 7\\) must take the carry \\(2\\), giving \\(16\\).",
        "misconceptionId": "G4-STEP:d5-B"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Checks the ones and finds \\(3 × 7 = 21\\), which is right, so Step 1 is picked anyway. The first mistake is Step 2, where the carry \\(2\\) from the ones must be added: \\(2 × 7 + 2 = 16\\).",
        "misconceptionId": "G4-STEP:d5-C"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 2 is wrong: the carry \\(2\\) from the ones is left out: the tens give \\(14 + 2 = 16\\).",
        "misconceptionId": "G4-STEP:d5-D"
      }
    ],
    "backward": "Checking a written sum line by line, from Ch2.",
    "forward": "In Chapter 12 the column method is used inside problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d5-B",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Reads the final \\(141\\) against the true product \\(161\\) and blames the last line.",
        "remediation": "Step 3 writes down exactly what Steps \\(1\\) and \\(2\\) produced; the first mistake is Step 2, where \\(2 × 7\\) must take the carry \\(2\\), giving \\(16\\)."
      },
      {
        "misconceptionId": "G4-STEP:d5-C",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Checks the ones and finds \\(3 × 7 = 21\\), which is right, so Step 1 is picked anyway.",
        "remediation": "The first mistake is Step 2, where the carry \\(2\\) from the ones must be added: \\(2 × 7 + 2 = 16\\)."
      },
      {
        "misconceptionId": "G4-STEP:d5-D",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 2 is wrong: the carry \\(2\\) from the ones is left out: the tens give \\(14 + 2 = 16\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "question": "A cinema hall sells \\(57\\) tickets at ₹ \\(7\\) each and the takings are written as ₹ \\(399\\). Is that reasonable?",
    "options": [
      {
        "text": "Yes, because it has the right number of digits",
        "correct": false,
        "feedback": "Chose \"Yes, because it has the right number of digits\". That judges by how the digits look instead of by size. \\(57\\) is about \\(60\\), so \\(57 × 7\\) is about \\(420\\), and \\(399\\) is close to the estimate.",
        "misconceptionId": "G4-ROUND:d6-A"
      },
      {
        "text": "No, it is too far from the estimate",
        "correct": false,
        "feedback": "Chose \"No, it is too far from the estimate\". That rejects an answer that the estimate puts close. \\(57\\) is about \\(60\\), so \\(57 × 7\\) is about \\(420\\), and \\(399\\) is close to the estimate.",
        "misconceptionId": "G4-ROUND:d6-B"
      },
      {
        "text": "Yes, that is about right",
        "correct": true,
        "feedback": "Correct. \\(57\\) is about \\(60\\), so \\(57 × 7\\) is about \\(420\\), and \\(399\\) is close to the estimate."
      },
      {
        "text": "There is no way to tell without working it out exactly",
        "correct": false,
        "feedback": "Chose \"There is no way to tell without working it out exactly\". That says an estimate cannot decide it, when rounding the numbers is enough. \\(57\\) is about \\(60\\), so \\(57 × 7\\) is about \\(420\\), and \\(399\\) is close to the estimate.",
        "misconceptionId": "G4-ROUND:d6-D"
      }
    ],
    "backward": "Rounding to the nearest ten and hundred, from Ch1.",
    "forward": "In Chapter 12 estimating first tells you whether a long answer can be right.",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d6-A",
        "description": "Chose Yes, because it has the right number of digits",
        "rootCause": "Rounding or Significant Figures Error — Because it has the right number of digits\".",
        "remediation": "That judges by how the digits look instead of by size. \\(57\\) is about \\(60\\), so \\(57 × 7\\) is about \\(420\\), and \\(399\\) is close to the estimate."
      },
      {
        "misconceptionId": "G4-ROUND:d6-B",
        "description": "Chose No, it is too far from the estimate",
        "rootCause": "Rounding or Significant Figures Error — It is too far from the estimate\".",
        "remediation": "That rejects an answer that the estimate puts close. \\(57\\) is about \\(60\\), so \\(57 × 7\\) is about \\(420\\), and \\(399\\) is close to the estimate."
      },
      {
        "misconceptionId": "G4-ROUND:d6-D",
        "description": "Chose There is no way to tell without working it out exactly",
        "rootCause": "Rounding or Significant Figures Error — That says an estimate cannot decide it, when rounding the numbers is enough.",
        "remediation": "\\(57\\) is about \\(60\\), so \\(57 × 7\\) is about \\(420\\), and \\(399\\) is close to the estimate."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "Which wording says how to work out \\(25 × 4\\) by splitting \\(25\\)?",
    "options": [
      {
        "text": "\\(4 × 20\\) and \\(4 × 6\\)",
        "correct": false,
        "feedback": "Chose \\(4 × 20\\) and \\(4 × 6\\). That splits the number into parts that do not add back to it. \\(25\\) splits into \\(20\\) and \\(5\\), so \\(25 × 4\\) is \\(4 × 20\\) and \\(4 × 5\\), which make \\(80\\) and \\(20\\).",
        "misconceptionId": "G4-SPLIT:d7-A"
      },
      {
        "text": "\\(25 × 3\\) and \\(25 × 1\\)",
        "correct": false,
        "feedback": "Chose \\(25 × 3\\) and \\(25 × 1\\). That splits the number being multiplied by instead of the number itself. \\(25\\) splits into \\(20\\) and \\(5\\), so \\(25 × 4\\) is \\(4 × 20\\) and \\(4 × 5\\), which make \\(80\\) and \\(20\\).",
        "misconceptionId": "G4-SPLIT:d7-B"
      },
      {
        "text": "\\(4 × 25\\) added to \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4 × 25\\) added to \\(4\\). That multiplies the whole number and then adds the multiplier, instead of splitting it. \\(25\\) splits into \\(20\\) and \\(5\\), so \\(25 × 4\\) is \\(4 × 20\\) and \\(4 × 5\\), which make \\(80\\) and \\(20\\).",
        "misconceptionId": "G4-WRONGOP:d7-C"
      },
      {
        "text": "\\(4 × 20\\) and \\(4 × 5\\)",
        "correct": true,
        "feedback": "Correct. \\(25\\) splits into \\(20\\) and \\(5\\), so \\(25 × 4\\) is \\(4 × 20\\) and \\(4 × 5\\), which make \\(80\\) and \\(20\\)."
      }
    ],
    "backward": "Breaking a number into hundreds, tens and ones, from earlier years.",
    "forward": "In Chapter 12 this split is written with brackets.",
    "misconceptions": [
      {
        "misconceptionId": "G4-SPLIT:d7-A",
        "description": "Chose \\(4 × 20\\) and \\(4 × 6\\)",
        "rootCause": "Partial Product Missed or Misplaced — That splits the number into parts that do not add back to it.",
        "remediation": "\\(25\\) splits into \\(20\\) and \\(5\\), so \\(25 × 4\\) is \\(4 × 20\\) and \\(4 × 5\\), which make \\(80\\) and \\(20\\)."
      },
      {
        "misconceptionId": "G4-SPLIT:d7-B",
        "description": "Chose \\(25 × 3\\) and \\(25 × 1\\)",
        "rootCause": "Partial Product Missed or Misplaced — That splits the number being multiplied by instead of the number itself.",
        "remediation": "\\(25\\) splits into \\(20\\) and \\(5\\), so \\(25 × 4\\) is \\(4 × 20\\) and \\(4 × 5\\), which make \\(80\\) and \\(20\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d7-C",
        "description": "Chose \\(4 × 25\\) added to \\(4\\)",
        "rootCause": "Wrong Operation Substituted — That multiplies the whole number and then adds the multiplier, instead of splitting it.",
        "remediation": "\\(25\\) splits into \\(20\\) and \\(5\\), so \\(25 × 4\\) is \\(4 × 20\\) and \\(4 × 5\\), which make \\(80\\) and \\(20\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Division",
    "question": "\\(53\\) bottles are packed into crates of \\(7\\). Which statement describes the leftover?",
    "options": [
      {
        "text": "Nothing is left over",
        "correct": false,
        "feedback": "Chose \"Nothing is left over\". That says nothing is left when something is. \\(53 ÷ 7 = 7\\) \\(r\\) \\(4\\): \\(7\\) full groups, and \\(4\\) left over.",
        "misconceptionId": "G4-REPEAT:d8-A"
      },
      {
        "text": "\\(8\\) full groups, with none left over",
        "correct": false,
        "feedback": "Chose \\(8\\) full groups, with none left over. That counts the leftover as one more full group. \\(53 ÷ 7 = 7\\) \\(r\\) \\(4\\): \\(7\\) full groups, and \\(4\\) left over.",
        "misconceptionId": "G4-REMAINDER:d8-B"
      },
      {
        "text": "\\(7\\) left over",
        "correct": false,
        "feedback": "Chose \\(7\\) left over. That names the size of a group instead of the leftover. \\(53 ÷ 7 = 7\\) \\(r\\) \\(4\\): \\(7\\) full groups, and \\(4\\) left over.",
        "misconceptionId": "G4-REMAINDER:d8-C"
      },
      {
        "text": "\\(4\\) left over",
        "correct": true,
        "feedback": "Correct. \\(53 ÷ 7 = 7\\) \\(r\\) \\(4\\): \\(7\\) full groups, and \\(4\\) left over."
      }
    ],
    "backward": "Sharing small counts with some left over, from earlier years.",
    "forward": "In Chapter 5 what the leftover means decides how you write it.",
    "misconceptions": [
      {
        "misconceptionId": "G4-REPEAT:d8-A",
        "description": "Chose Nothing is left over",
        "rootCause": "Repeating Pattern Position Miscounted — That says nothing is left when something is.",
        "remediation": "\\(53 ÷ 7 = 7\\) \\(r\\) \\(4\\): \\(7\\) full groups, and \\(4\\) left over."
      },
      {
        "misconceptionId": "G4-REMAINDER:d8-B",
        "description": "Chose \\(8\\) full groups, with none left over",
        "rootCause": "Remainder Dropped or Misplaced (Division) — That counts the leftover as one more full group.",
        "remediation": "\\(53 ÷ 7 = 7\\) \\(r\\) \\(4\\): \\(7\\) full groups, and \\(4\\) left over."
      },
      {
        "misconceptionId": "G4-REMAINDER:d8-C",
        "description": "Chose \\(7\\) left over",
        "rootCause": "Remainder Dropped or Misplaced (Division) — That names the size of a group instead of the leftover.",
        "remediation": "\\(53 ÷ 7 = 7\\) \\(r\\) \\(4\\): \\(7\\) full groups, and \\(4\\) left over."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "Which is greater: \\(23 × 9\\) or \\(33 × 6\\)?",
    "options": [
      {
        "text": "\\(33 × 6\\) is greater, because \\(33\\) is the biggest number there",
        "correct": false,
        "feedback": "Chose \\(33 × 6\\) is greater, because \\(33\\) is the biggest number there. That picks the side holding the single biggest number, without working out either product. \\(23 × 9 = 207\\) and \\(33 × 6 = 198\\).",
        "misconceptionId": "G4-INCOMPLETE:d9-A"
      },
      {
        "text": "\\(33 × 6\\) is greater, because its numbers add to more",
        "correct": false,
        "feedback": "Chose \\(33 × 6\\) is greater, because its numbers add to more. That compares the sums of the two pairs instead of their products. \\(23 × 9 = 207\\) and \\(33 × 6 = 198\\).",
        "misconceptionId": "G4-PAIRS:d9-B"
      },
      {
        "text": "\\(23 × 9\\) is greater: it makes \\(207\\) against \\(198\\)",
        "correct": true,
        "feedback": "Correct. \\(23 × 9 = 207\\) and \\(33 × 6 = 198\\)."
      },
      {
        "text": "\\(33 × 6\\) is greater: it makes \\(210\\)",
        "correct": false,
        "feedback": "Chose \\(33 × 6\\) is greater: it makes \\(210\\). That works out one side and guesses the other. \\(23 × 9 = 207\\) and \\(33 × 6 = 198\\).",
        "misconceptionId": "G4-ARITH:d9-D"
      }
    ],
    "backward": "Comparing and ordering numbers by place value, from Ch1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d9-A",
        "description": "Chose \\(33 × 6\\) is greater, because \\(33\\) is the biggest number there",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That picks the side holding the single biggest number, without working out either product.",
        "remediation": "\\(23 × 9 = 207\\) and \\(33 × 6 = 198\\)."
      },
      {
        "misconceptionId": "G4-PAIRS:d9-B",
        "description": "Chose \\(33 × 6\\) is greater, because its numbers add to more",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That compares the sums of the two pairs instead of their products.",
        "remediation": "\\(23 × 9 = 207\\) and \\(33 × 6 = 198\\)."
      },
      {
        "misconceptionId": "G4-ARITH:d9-D",
        "description": "Chose \\(33 × 6\\) is greater: it makes \\(210\\)",
        "rootCause": "Computation Error — That works out one side and guesses the other.",
        "remediation": "\\(23 × 9 = 207\\) and \\(33 × 6 = 198\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "question": "About how much is \\(877 × 3\\)? Use the nearest hundred to \\(877\\).",
    "options": [
      {
        "text": "\\(2631\\)",
        "correct": false,
        "feedback": "Chose \\(2631\\). That works out the exact answer, not the estimate. \\(877\\) rounds to \\(900\\), and \\(900 × 3 = 2700\\).",
        "misconceptionId": "G4-ROUND:d10-A"
      },
      {
        "text": "\\(2700\\)",
        "correct": true,
        "feedback": "Correct. \\(877\\) rounds to \\(900\\), and \\(900 × 3 = 2700\\)."
      },
      {
        "text": "\\(903\\)",
        "correct": false,
        "feedback": "Chose \\(903\\). That adds the rounded numbers instead of multiplying them. \\(877\\) rounds to \\(900\\), and \\(900 × 3 = 2700\\).",
        "misconceptionId": "G4-OPSWAP:d10-C"
      },
      {
        "text": "\\(2400\\)",
        "correct": false,
        "feedback": "Chose \\(2400\\). Rounded \\(877\\) down to \\(800\\) instead of up to \\(900\\), \\(800 × 3 = 2400\\). The tens digit \\(7\\) sends it up, so the estimate is \\(900 × 3 = 2700\\).",
        "misconceptionId": "G4-ROUND:d10-D"
      }
    ],
    "backward": "Rounding to the nearest ten and hundred, from Ch1.",
    "forward": "In Chapter 12 an estimate is how you check a long answer is sensible.",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d10-A",
        "description": "Chose \\(2631\\)",
        "rootCause": "Rounding or Significant Figures Error — That works out the exact answer, not the estimate.",
        "remediation": "\\(877\\) rounds to \\(900\\), and \\(900 × 3 = 2700\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:d10-C",
        "description": "Chose \\(903\\)",
        "rootCause": "Wrong Operation Substituted — That adds the rounded numbers instead of multiplying them.",
        "remediation": "\\(877\\) rounds to \\(900\\), and \\(900 × 3 = 2700\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d10-D",
        "description": "Chose \\(2400\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(877\\) down to \\(800\\) instead of up to \\(900\\), \\(800 × 3 = 2400\\).",
        "remediation": "The tens digit \\(7\\) sends it up, so the estimate is \\(900 × 3 = 2700\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "A school must carry \\(92\\) students in vans of \\(6\\) seats. How many vans must it book?",
    "options": [
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). That rounds up a second time, so the count is one past what the story needs. \\(92 ÷ 6 = 15\\) \\(r\\) \\(2\\); the \\(2\\) left over still need one more, so \\(16\\).",
        "misconceptionId": "G4-REMAINDER:d11-A"
      },
      {
        "text": "\\(15\\) \\(r\\) \\(2\\)",
        "correct": false,
        "feedback": "Chose \\(15\\) \\(r\\) \\(2\\). That gives the quotient with its remainder, not the count the question asks for. \\(92 ÷ 6 = 15\\) \\(r\\) \\(2\\); the \\(2\\) left over still need one more, so \\(16\\).",
        "misconceptionId": "G4-WRONGQ:d11-B"
      },
      {
        "text": "\\(16\\)",
        "correct": true,
        "feedback": "Correct. \\(92 ÷ 6 = 15\\) \\(r\\) \\(2\\); the \\(2\\) left over still need one more, so \\(16\\)."
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). That rounds down and leaves out the part-full one the story still needs. \\(92 ÷ 6 = 15\\) \\(r\\) \\(2\\); the \\(2\\) left over still need one more, so \\(16\\).",
        "misconceptionId": "G4-REMAINDER:d11-D"
      }
    ],
    "backward": "Sharing small counts with some left over, from earlier years.",
    "forward": "In Chapter 12 deciding what to do with the leftover is part of longer problems.",
    "misconceptions": [
      {
        "misconceptionId": "G4-REMAINDER:d11-A",
        "description": "Chose \\(17\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — That rounds up a second time, so the count is one past what the story needs.",
        "remediation": "\\(92 ÷ 6 = 15\\) \\(r\\) \\(2\\); the \\(2\\) left over still need one more, so \\(16\\)."
      },
      {
        "misconceptionId": "G4-WRONGQ:d11-B",
        "description": "Chose \\(15\\) \\(r\\) \\(2\\)",
        "rootCause": "Wrong Value Reported — That gives the quotient with its remainder, not the count the question asks for.",
        "remediation": "\\(92 ÷ 6 = 15\\) \\(r\\) \\(2\\); the \\(2\\) left over still need one more, so \\(16\\)."
      },
      {
        "misconceptionId": "G4-REMAINDER:d11-D",
        "description": "Chose \\(15\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — That rounds down and leaves out the part-full one the story still needs.",
        "remediation": "\\(92 ÷ 6 = 15\\) \\(r\\) \\(2\\); the \\(2\\) left over still need one more, so \\(16\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "question": "A bakery sells rusks at ₹ \\(4\\) each. What do \\(8\\) dozen rusks cost? A dozen is \\(12\\).",
    "options": [
      {
        "text": "₹ \\(320\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(320\\). That counts a dozen as ten. \\(8\\) dozen is \\(8 × 12 = 96\\), and \\(96\\) × ₹ \\(4\\) = ₹ \\(384\\).",
        "misconceptionId": "G4-DOZEN:d12-A"
      },
      {
        "text": "₹ \\(80\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(80\\). That adds \\(12\\) instead of multiplying by it. \\(8\\) dozen is \\(8 × 12 = 96\\), and \\(96\\) × ₹ \\(4\\) = ₹ \\(384\\).",
        "misconceptionId": "G4-OPSWAP:d12-B"
      },
      {
        "text": "₹ \\(384\\)",
        "correct": true,
        "feedback": "Correct. \\(8\\) dozen is \\(8 × 12 = 96\\), and \\(96\\) × ₹ \\(4\\) = ₹ \\(384\\)."
      },
      {
        "text": "₹ \\(336\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(336\\). Counted one dozen too few, \\(7 × 12 = 84\\) and \\(84 × 4 = 336\\) instead of \\(96 × 4 = 384\\).",
        "misconceptionId": "G4-DOZEN:d12-D"
      }
    ],
    "backward": "Counting in twelves, from earlier years.",
    "forward": "In Chapter 4 these tables lead to factors and multiples.",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOZEN:d12-A",
        "description": "Chose ₹ \\(320\\)",
        "rootCause": "Dozen Counted as Ten (Unit Conversion) — That counts a dozen as ten.",
        "remediation": "\\(8\\) dozen is \\(8 × 12 = 96\\), and \\(96\\) × ₹ \\(4\\) = ₹ \\(384\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:d12-B",
        "description": "Chose ₹ \\(80\\)",
        "rootCause": "Wrong Operation Substituted — That adds \\(12\\) instead of multiplying by it.",
        "remediation": "\\(8\\) dozen is \\(8 × 12 = 96\\), and \\(96\\) × ₹ \\(4\\) = ₹ \\(384\\)."
      },
      {
        "misconceptionId": "G4-DOZEN:d12-D",
        "description": "Chose ₹ \\(336\\)",
        "rootCause": "Dozen Counted as Ten (Unit Conversion) — Counted one dozen too few, \\(7 × 12 = 84\\) and \\(84 × 4 = 336\\) instead of \\(96 × 4 = 384\\).",
        "remediation": "A dozen is 12, not 10: multiply the number of dozens by 12."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "question": "Work out \\(21 × 25\\). Four twenty-fives make one hundred.",
    "options": [
      {
        "text": "\\(525\\)",
        "correct": true,
        "feedback": "Correct. \\(21 × 100 = 2100\\), and a quarter of that is \\(525\\)."
      },
      {
        "text": "\\(2100\\)",
        "correct": false,
        "feedback": "Chose \\(2100\\). That multiplies by a hundred and forgets to take the quarter. \\(21 × 100 = 2100\\), and a quarter of that is \\(525\\).",
        "misconceptionId": "G4-INCOMPLETE:d13-B"
      },
      {
        "text": "\\(46\\)",
        "correct": false,
        "feedback": "Chose \\(46\\). That adds \\(25\\) instead of multiplying by it. \\(21 × 100 = 2100\\), and a quarter of that is \\(525\\).",
        "misconceptionId": "G4-OPSWAP:d13-C"
      },
      {
        "text": "\\(420\\)",
        "correct": false,
        "feedback": "Chose \\(420\\). That uses twenty of the twenty-five and forgets the five. \\(21 × 100 = 2100\\), and a quarter of that is \\(525\\).",
        "misconceptionId": "G4-INCOMPLETE:d13-D"
      }
    ],
    "backward": "Quarters of a hundred, as in prices built from ₹ \\(25\\), from earlier years.",
    "forward": "In Chapter 12 quick multiplications like this save time in long problems.",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d13-B",
        "description": "Chose \\(2100\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That multiplies by a hundred and forgets to take the quarter.",
        "remediation": "\\(21 × 100 = 2100\\), and a quarter of that is \\(525\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:d13-C",
        "description": "Chose \\(46\\)",
        "rootCause": "Wrong Operation Substituted — That adds \\(25\\) instead of multiplying by it.",
        "remediation": "\\(21 × 100 = 2100\\), and a quarter of that is \\(525\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d13-D",
        "description": "Chose \\(420\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That uses twenty of the twenty-five and forgets the five.",
        "remediation": "\\(21 × 100 = 2100\\), and a quarter of that is \\(525\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Division",
    "question": "What is \\(93 ÷ 4\\)? Answer in the form quotient \\(r\\) remainder.",
    "options": [
      {
        "text": "\\(1\\) \\(r\\) \\(23\\)",
        "correct": false,
        "feedback": "Chose \\(1\\) \\(r\\) \\(23\\). That swaps the quotient and the remainder. \\(4 × 23 = 92\\) and \\(93 − 92 = 1\\), so \\(93 ÷ 4 = 23\\) \\(r\\) \\(1\\).",
        "misconceptionId": "G4-REMAINDER:d14-A"
      },
      {
        "text": "\\(23\\) \\(r\\) \\(1\\)",
        "correct": true,
        "feedback": "Correct. \\(4 × 23 = 92\\) and \\(93 − 92 = 1\\), so \\(93 ÷ 4 = 23\\) \\(r\\) \\(1\\)."
      },
      {
        "text": "\\(24\\) \\(r\\) \\(1\\)",
        "correct": false,
        "feedback": "Chose \\(24\\) \\(r\\) \\(1\\). Counted one group too many and kept the same leftover, \\(24 × 4 = 96\\), which is past \\(93\\), instead of \\(23 × 4 = 92\\) with \\(1\\) left.",
        "misconceptionId": "G4-REMAINDER:d14-C"
      },
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). That drops the remainder. \\(4 × 23 = 92\\) and \\(93 − 92 = 1\\), so \\(93 ÷ 4 = 23\\) \\(r\\) \\(1\\).",
        "misconceptionId": "G4-REMAINDER:d14-D"
      }
    ],
    "backward": "Sharing small counts with some left over, from earlier years.",
    "forward": "In Chapter 5 the leftover is written as a part of one whole instead.",
    "misconceptions": [
      {
        "misconceptionId": "G4-REMAINDER:d14-A",
        "description": "Chose \\(1\\) \\(r\\) \\(23\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — That swaps the quotient and the remainder.",
        "remediation": "\\(4 × 23 = 92\\) and \\(93 − 92 = 1\\), so \\(93 ÷ 4 = 23\\) \\(r\\) \\(1\\)."
      },
      {
        "misconceptionId": "G4-REMAINDER:d14-C",
        "description": "Chose \\(24\\) \\(r\\) \\(1\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Counted one group too many and kept the same leftover, \\(24 × 4 = 96\\), which is past \\(93\\), instead of \\(23 × 4 = 92\\) with \\(1\\) left.",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      },
      {
        "misconceptionId": "G4-REMAINDER:d14-D",
        "description": "Chose \\(23\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — That drops the remainder.",
        "remediation": "\\(4 × 23 = 92\\) and \\(93 − 92 = 1\\), so \\(93 ÷ 4 = 23\\) \\(r\\) \\(1\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "A number multiplied by \\(7\\) gives \\(119\\). What is the number?",
    "options": [
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Took \\(49 ÷ 7\\) as \\(9\\) at the second step, giving \\(19\\) instead of \\(17\\), when \\(7 × 17 = 119\\).",
        "misconceptionId": "G4-TABLES:d15-A"
      },
      {
        "text": "\\(119\\)",
        "correct": false,
        "feedback": "Chose \\(119\\). Handed back the product untouched instead of dividing by \\(7\\), when \\(119 ÷ 7 = 17\\).",
        "misconceptionId": "G4-OPSWAP:d15-B"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). That is a table fact one row off. \\(119 ÷ 7 = 17\\), because \\(7 × 17 = 119\\).",
        "misconceptionId": "G4-TABLES:d15-C"
      },
      {
        "text": "\\(17\\)",
        "correct": true,
        "feedback": "Correct. \\(119 ÷ 7 = 17\\), because \\(7 × 17 = 119\\)."
      }
    ],
    "backward": "Checking an answer by the inverse, from Ch2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:d15-A",
        "description": "Chose \\(19\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(49 ÷ 7\\) as \\(9\\) at the second step, giving \\(19\\) instead of \\(17\\), when \\(7 × 17 = 119\\).",
        "remediation": "Say the table fact slowly or count up in the table, then check it with the inverse."
      },
      {
        "misconceptionId": "G4-OPSWAP:d15-B",
        "description": "Chose \\(119\\)",
        "rootCause": "Wrong Operation Substituted — Handed back the product untouched instead of dividing by \\(7\\), when \\(119 ÷ 7 = 17\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-TABLES:d15-C",
        "description": "Chose \\(18\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That is a table fact one row off.",
        "remediation": "\\(119 ÷ 7 = 17\\), because \\(7 × 17 = 119\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "What is \\(27 × 8\\)?",
    "options": [
      {
        "text": "\\(216\\)",
        "correct": true,
        "feedback": "Correct. \\(27 × 8 = 216\\), working right to left and carrying between columns."
      },
      {
        "text": "\\(566\\)",
        "correct": false,
        "feedback": "Chose \\(566\\). That adds the carry to the digit before multiplying it. \\(27 × 8 = 216\\), working right to left and carrying between columns.",
        "misconceptionId": "G4-CARRY:d16-B"
      },
      {
        "text": "\\(266\\)",
        "correct": false,
        "feedback": "Chose \\(266\\). That adds one carry twice. \\(27 × 8 = 216\\), working right to left and carrying between columns.",
        "misconceptionId": "G4-CARRY:d16-C"
      },
      {
        "text": "\\(166\\)",
        "correct": false,
        "feedback": "Chose \\(166\\). That leaves out a carry between columns. \\(27 × 8 = 216\\), working right to left and carrying between columns.",
        "misconceptionId": "G4-CARRY:d16-D"
      }
    ],
    "backward": "The multiplication tables up to \\(10\\), from earlier years.",
    "forward": "In Chapter 12 the column method sits inside problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:d16-B",
        "description": "Chose \\(566\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That adds the carry to the digit before multiplying it.",
        "remediation": "\\(27 × 8 = 216\\), working right to left and carrying between columns."
      },
      {
        "misconceptionId": "G4-CARRY:d16-C",
        "description": "Chose \\(266\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That adds one carry twice.",
        "remediation": "\\(27 × 8 = 216\\), working right to left and carrying between columns."
      },
      {
        "misconceptionId": "G4-CARRY:d16-D",
        "description": "Chose \\(166\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That leaves out a carry between columns.",
        "remediation": "\\(27 × 8 = 216\\), working right to left and carrying between columns."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "A school function recipe uses \\(237\\) grams of rice for one batch. How much rice do \\(3\\) batches need?",
    "options": [
      {
        "text": "\\(79\\) grams",
        "correct": false,
        "feedback": "Chose \\(79\\) grams. That divides by the number of batches where multiplying is needed. One batch takes \\(237\\) grams, so \\(3\\) batches take \\(711\\) grams \\((3 × 237)\\).",
        "misconceptionId": "G4-WRONGOP:d17-A"
      },
      {
        "text": "\\(240\\) grams",
        "correct": false,
        "feedback": "Chose \\(240\\) grams. That adds the scaling number instead of multiplying by it. One batch takes \\(237\\) grams, so \\(3\\) batches take \\(711\\) grams \\((3 × 237)\\).",
        "misconceptionId": "G4-OPSWAP:d17-B"
      },
      {
        "text": "\\(711\\) grams",
        "correct": true,
        "feedback": "Correct. One batch takes \\(237\\) grams, so \\(3\\) batches take \\(711\\) grams \\((3 × 237)\\)."
      },
      {
        "text": "\\(721\\) grams",
        "correct": false,
        "feedback": "Chose \\(721\\) grams. Carried \\(3\\) instead of \\(2\\) out of \\(3 × 7 = 21\\), so the tens gave \\(9 + 3 = 12\\) and the answer read \\(721\\) instead of \\(711\\).",
        "misconceptionId": "G4-CARRY:d17-D"
      }
    ],
    "backward": "Adding the same number again and again, from earlier years.",
    "forward": "In Chapter 5 scaling leads to finding parts of an amount.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d17-A",
        "description": "Chose \\(79\\) grams",
        "rootCause": "Wrong Operation Substituted — That divides by the number of batches where multiplying is needed.",
        "remediation": "One batch takes \\(237\\) grams, so \\(3\\) batches take \\(711\\) grams \\((3 × 237)\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:d17-B",
        "description": "Chose \\(240\\) grams",
        "rootCause": "Wrong Operation Substituted — That adds the scaling number instead of multiplying by it.",
        "remediation": "One batch takes \\(237\\) grams, so \\(3\\) batches take \\(711\\) grams \\((3 × 237)\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d17-D",
        "description": "Chose \\(721\\) grams",
        "rootCause": "Carry Missed or Doubled When Adding — Carried \\(3\\) instead of \\(2\\) out of \\(3 × 7 = 21\\), so the tens gave \\(9 + 3 = 12\\) and the answer read \\(721\\) instead of \\(711\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "question": "At the cycle shop a carrier costs ₹ \\(18\\) and a bell costs ₹ \\(6\\). The carrier costs how many times as much?",
    "options": [
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). That adds the two numbers. \\(18 ÷ 6 = 3\\), so \\(18\\) is \\(3\\) times \\(6\\).",
        "misconceptionId": "G4-WRONGOP:d18-A"
      },
      {
        "text": "\\(3\\)",
        "correct": true,
        "feedback": "Correct. \\(18 ÷ 6 = 3\\), so \\(18\\) is \\(3\\) times \\(6\\)."
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). That uses the fact one row off, so the count of times is one off. \\(18 ÷ 6 = 3\\), so \\(18\\) is \\(3\\) times \\(6\\).",
        "misconceptionId": "G4-TABLES:d18-C"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). That recalls one table fact wrongly while dividing. \\(18 ÷ 6 = 3\\), so \\(18\\) is \\(3\\) times \\(6\\).",
        "misconceptionId": "G4-TABLES:d18-D"
      }
    ],
    "backward": "The multiplication tables up to \\(10\\), from earlier years.",
    "forward": "In Chapter 4 these tables lead to factors and multiples.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d18-A",
        "description": "Chose \\(24\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers.",
        "remediation": "\\(18 ÷ 6 = 3\\), so \\(18\\) is \\(3\\) times \\(6\\)."
      },
      {
        "misconceptionId": "G4-TABLES:d18-C",
        "description": "Chose \\(4\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That uses the fact one row off, so the count of times is one off.",
        "remediation": "\\(18 ÷ 6 = 3\\), so \\(18\\) is \\(3\\) times \\(6\\)."
      },
      {
        "misconceptionId": "G4-TABLES:d18-D",
        "description": "Chose \\(5\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That recalls one table fact wrongly while dividing.",
        "remediation": "\\(18 ÷ 6 = 3\\), so \\(18\\) is \\(3\\) times \\(6\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "question": "What is half of \\(130\\)?",
    "options": [
      {
        "text": "\\(650\\)",
        "correct": false,
        "feedback": "Chose \\(650\\). Multiplied by \\(5\\) instead of halving, \\(130 × 5 = 650\\) instead of \\(130 ÷ 2 = 65\\).",
        "misconceptionId": "G4-OPSWAP:d19-A"
      },
      {
        "text": "\\(70\\)",
        "correct": false,
        "feedback": "Chose \\(70\\). That halves the tens but keeps the leftover whole instead of halving it. Half of \\(130\\) is \\(65\\): the leftover ten becomes five ones.",
        "misconceptionId": "G4-OPSWAP:d19-B"
      },
      {
        "text": "\\(260\\)",
        "correct": false,
        "feedback": "Chose \\(260\\). That doubles where the question halves. Half of \\(130\\) is \\(65\\): the leftover ten becomes five ones.",
        "misconceptionId": "G4-REMAINDER:d19-C"
      },
      {
        "text": "\\(65\\)",
        "correct": true,
        "feedback": "Correct. Half of \\(130\\) is \\(65\\): the leftover ten becomes five ones."
      }
    ],
    "backward": "Doubles and halves of small numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:d19-A",
        "description": "Chose \\(650\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied by \\(5\\) instead of halving, \\(130 × 5 = 650\\) instead of \\(130 ÷ 2 = 65\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-OPSWAP:d19-B",
        "description": "Chose \\(70\\)",
        "rootCause": "Wrong Operation Substituted — That halves the tens but keeps the leftover whole instead of halving it.",
        "remediation": "Half of \\(130\\) is \\(65\\): the leftover ten becomes five ones."
      },
      {
        "misconceptionId": "G4-REMAINDER:d19-C",
        "description": "Chose \\(260\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — That doubles where the question halves.",
        "remediation": "Half of \\(130\\) is \\(65\\): the leftover ten becomes five ones."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "question": "Which pair of numbers, each between \\(2\\) and \\(12\\), has \\(88\\) as its product?",
    "options": [
      {
        "text": "\\(8\\) and \\(11\\)",
        "correct": true,
        "feedback": "Correct. \\(8 × 11 = 88\\), and no other pair between \\(2\\) and \\(12\\) makes \\(88\\)."
      },
      {
        "text": "\\(9\\) and \\(10\\)",
        "correct": false,
        "feedback": "Chose \\(9\\) and \\(10\\). That takes one number of the pair up and the other down, which changes the product. \\(8 × 11 = 88\\), and no other pair between \\(2\\) and \\(12\\) makes \\(88\\).",
        "misconceptionId": "G4-PAIRS:d20-B"
      },
      {
        "text": "\\(8\\) and \\(12\\)",
        "correct": false,
        "feedback": "Chose \\(8\\) and \\(12\\). That picks a pair one table row off, so the product is close but wrong. \\(8 × 11 = 88\\), and no other pair between \\(2\\) and \\(12\\) makes \\(88\\).",
        "misconceptionId": "G4-TABLES:d20-C"
      },
      {
        "text": "\\(68\\) and \\(20\\)",
        "correct": false,
        "feedback": "Chose \\(68\\) and \\(20\\). That picks a pair that adds to the number instead of multiplying to it. \\(8 × 11 = 88\\), and no other pair between \\(2\\) and \\(12\\) makes \\(88\\).",
        "misconceptionId": "G4-OPSWAP:d20-D"
      }
    ],
    "backward": "The multiplication tables up to \\(10\\), from earlier years.",
    "forward": "In Chapter 4 a pair like this is called a factor pair.",
    "misconceptions": [
      {
        "misconceptionId": "G4-PAIRS:d20-B",
        "description": "Chose \\(9\\) and \\(10\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That takes one number of the pair up and the other down, which changes the product.",
        "remediation": "\\(8 × 11 = 88\\), and no other pair between \\(2\\) and \\(12\\) makes \\(88\\)."
      },
      {
        "misconceptionId": "G4-TABLES:d20-C",
        "description": "Chose \\(8\\) and \\(12\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That picks a pair one table row off, so the product is close but wrong.",
        "remediation": "\\(8 × 11 = 88\\), and no other pair between \\(2\\) and \\(12\\) makes \\(88\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:d20-D",
        "description": "Chose \\(68\\) and \\(20\\)",
        "rootCause": "Wrong Operation Substituted — That picks a pair that adds to the number instead of multiplying to it.",
        "remediation": "\\(8 × 11 = 88\\), and no other pair between \\(2\\) and \\(12\\) makes \\(88\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "What number makes this true: \\(6\\) × □ = \\(54\\)?",
    "options": [
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). That writes one digit of the working wrongly, so the answer is out by a little. \\(54 ÷ 6 = 9\\), because \\(6 × 9 = 54\\).",
        "misconceptionId": "G4-TABLES:d21-A"
      },
      {
        "text": "\\(54\\)",
        "correct": false,
        "feedback": "Chose \\(54\\). Gave the product itself as the missing number instead of dividing by \\(6\\), when \\(54 ÷ 6 = 9\\).",
        "misconceptionId": "G4-OPSWAP:d21-B"
      },
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. \\(54 ÷ 6 = 9\\), because \\(6 × 9 = 54\\)."
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). That is a table fact one row off. \\(54 ÷ 6 = 9\\), because \\(6 × 9 = 54\\).",
        "misconceptionId": "G4-TABLES:d21-D"
      }
    ],
    "backward": "Checking an answer by the inverse, from Ch2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:d21-A",
        "description": "Chose \\(11\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That writes one digit of the working wrongly, so the answer is out by a little.",
        "remediation": "\\(54 ÷ 6 = 9\\), because \\(6 × 9 = 54\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:d21-B",
        "description": "Chose \\(54\\)",
        "rootCause": "Wrong Operation Substituted — Gave the product itself as the missing number instead of dividing by \\(6\\), when \\(54 ÷ 6 = 9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-TABLES:d21-D",
        "description": "Chose \\(8\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That is a table fact one row off.",
        "remediation": "\\(54 ÷ 6 = 9\\), because \\(6 × 9 = 54\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "A librarian has \\(714\\) books and \\(7\\) racks, and every rack must hold the same number. How many go on one rack?",
    "options": [
      {
        "text": "\\(102\\)",
        "correct": true,
        "feedback": "Correct. \\(714 ÷ 7 = 102\\), because \\(7 × 102 = 714\\)."
      },
      {
        "text": "\\(119\\)",
        "correct": false,
        "feedback": "Chose \\(119\\). Divided by \\(6\\) instead of \\(7\\), \\(714 ÷ 6 = 119\\). \\(714 ÷ 7 = 102\\), because \\(7 × 102 = 714\\).",
        "misconceptionId": "G4-WRONGOP:d22-B"
      },
      {
        "text": "\\(103\\)",
        "correct": false,
        "feedback": "Chose \\(103\\). That counts the groups right but puts one item too many in each group. \\(714 ÷ 7 = 102\\), because \\(7 × 102 = 714\\).",
        "misconceptionId": "G4-COUNT:d22-C"
      },
      {
        "text": "\\(707\\)",
        "correct": false,
        "feedback": "Chose \\(707\\). That takes the number of shares away instead of dividing. \\(714 ÷ 7 = 102\\), because \\(7 × 102 = 714\\).",
        "misconceptionId": "G4-OPSWAP:d22-D"
      }
    ],
    "backward": "Sharing small counts equally, from earlier years.",
    "forward": "In Chapter 5 equal sharing becomes finding a part of a quantity.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d22-B",
        "description": "Chose \\(119\\)",
        "rootCause": "Wrong Operation Substituted — Divided by \\(6\\) instead of \\(7\\), \\(714 ÷ 6 = 119\\).",
        "remediation": "\\(714 ÷ 7 = 102\\), because \\(7 × 102 = 714\\)."
      },
      {
        "misconceptionId": "G4-COUNT:d22-C",
        "description": "Chose \\(103\\)",
        "rootCause": "Counting Off-By-One — That counts the groups right but puts one item too many in each group.",
        "remediation": "\\(714 ÷ 7 = 102\\), because \\(7 × 102 = 714\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:d22-D",
        "description": "Chose \\(707\\)",
        "rootCause": "Wrong Operation Substituted — That takes the number of shares away instead of dividing.",
        "remediation": "\\(714 ÷ 7 = 102\\), because \\(7 × 102 = 714\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "Work out \\(16 × 22\\) by partial products.",
    "options": [
      {
        "text": "\\(32\\)",
        "correct": false,
        "feedback": "Chose \\(32\\). That multiplies by the ones digit only. \\(16 × 2 = 32\\) and \\(16 × 20 = 320\\); added, \\(352\\).",
        "misconceptionId": "G4-SPLIT:d23-A"
      },
      {
        "text": "\\(64\\)",
        "correct": false,
        "feedback": "Chose \\(64\\). That writes the tens partial product without its end zero. \\(16 × 2 = 32\\) and \\(16 × 20 = 320\\); added, \\(352\\).",
        "misconceptionId": "G4-SPLIT:d23-B"
      },
      {
        "text": "\\(354\\)",
        "correct": false,
        "feedback": "Chose \\(354\\). Took \\(2 × 6\\) as \\(14\\) inside the ones partial product, so \\(16 × 2\\) came to \\(34\\) and \\(320 + 34 = 354\\) instead of \\(320 + 32 = 352\\).",
        "misconceptionId": "G4-TABLES:d23-C"
      },
      {
        "text": "\\(352\\)",
        "correct": true,
        "feedback": "Correct. \\(16 × 2 = 32\\) and \\(16 × 20 = 320\\); added, \\(352\\)."
      }
    ],
    "backward": "Adding two partial sums in columns, from Ch2.",
    "forward": "In Chapter 12 two-digit products appear inside longer problems.",
    "misconceptions": [
      {
        "misconceptionId": "G4-SPLIT:d23-A",
        "description": "Chose \\(32\\)",
        "rootCause": "Partial Product Missed or Misplaced — That multiplies by the ones digit only.",
        "remediation": "\\(16 × 2 = 32\\) and \\(16 × 20 = 320\\); added, \\(352\\)."
      },
      {
        "misconceptionId": "G4-SPLIT:d23-B",
        "description": "Chose \\(64\\)",
        "rootCause": "Partial Product Missed or Misplaced — That writes the tens partial product without its end zero.",
        "remediation": "\\(16 × 2 = 32\\) and \\(16 × 20 = 320\\); added, \\(352\\)."
      },
      {
        "misconceptionId": "G4-TABLES:d23-C",
        "description": "Chose \\(354\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(2 × 6\\) as \\(14\\) inside the ones partial product, so \\(16 × 2\\) came to \\(34\\) and \\(320 + 34 = 354\\) instead of \\(320 + 32 = 352\\).",
        "remediation": "Say the table fact slowly or count up in the table, then check it with the inverse."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C4",
    "clusterName": "Division",
    "question": "Here is a worked division of \\(190\\) by \\(8\\), with its check. Step 1: divide: \\(190 ÷ 8\\) gives \\(33\\); Step 2: the leftover is \\(6\\); Step 3: check: \\(8\\) times \\(33\\), plus \\(6\\), gives \\(270\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Works the check exactly as written, \\(8 × 33 + 6 = 270\\), and blames it for not landing on \\(190\\). The check is carried out correctly on the numbers it was handed; the first mistake is Step 1, where \\(190 ÷ 8 = 23\\) remainder \\(6\\), not \\(33\\).",
        "misconceptionId": "G4-INVERSE:d24-A"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Takes the leftover to be wrong because it sits beside a wrong quotient. \\(190 − 8 × 23 = 6\\), so the leftover of \\(6\\) is right; the first mistake is Step 1, where \\(190 ÷ 8 = 23\\) remainder \\(6\\), not \\(33\\).",
        "misconceptionId": "G4-REMAINDER:d24-B"
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 1: \\(190 ÷ 8\\) gives \\(23\\), not \\(33\\)."
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: \\(190 ÷ 8\\) gives \\(23\\), not \\(33\\).",
        "misconceptionId": "G4-STEP:d24-D"
      }
    ],
    "backward": "Checking a written calculation line by line, from Ch2.",
    "forward": "In Chapter 5 equal sharing leads to finding parts of quantities.",
    "misconceptions": [
      {
        "misconceptionId": "G4-INVERSE:d24-A",
        "description": "Chose Step 3",
        "rootCause": "Inverse Operation Not Used to Check — Works the check exactly as written, \\(8 × 33 + 6 = 270\\), and blames it for not landing on \\(190\\).",
        "remediation": "The check is carried out correctly on the numbers it was handed; the first mistake is Step 1, where \\(190 ÷ 8 = 23\\) remainder \\(6\\), not \\(33\\)."
      },
      {
        "misconceptionId": "G4-REMAINDER:d24-B",
        "description": "Chose Step 2",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Takes the leftover to be wrong because it sits beside a wrong quotient.",
        "remediation": "\\(190 − 8 × 23 = 6\\), so the leftover of \\(6\\) is right; the first mistake is Step 1, where \\(190 ÷ 8 = 23\\) remainder \\(6\\), not \\(33\\)."
      },
      {
        "misconceptionId": "G4-STEP:d24-D",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 1 is wrong: \\(190 ÷ 8\\) gives \\(23\\), not \\(33\\).",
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
    "clusterName": "Facts and meaning",
    "question": "A fruit stall has \\(13\\) dozen bananas. A dozen is \\(12\\). How many bananas is that?",
    "options": [
      {
        "text": "\\(130\\)",
        "correct": false,
        "feedback": "Chose \\(130\\). That counts a dozen as ten. \\(13\\) dozen is \\(13 × 12 = 156\\).",
        "misconceptionId": "G4-DOZEN:r1-A"
      },
      {
        "text": "\\(166\\)",
        "correct": false,
        "feedback": "Chose \\(166\\). Added the two partial products with a carry that nothing makes, writing \\(26 + 130\\) as \\(166\\) instead of \\(156\\).",
        "misconceptionId": "G4-SPLIT:r1-B"
      },
      {
        "text": "\\(144\\)",
        "correct": false,
        "feedback": "Chose \\(144\\). Counted one dozen too few, \\(12 × 12 = 144\\) instead of \\(13 × 12 = 156\\).",
        "misconceptionId": "G4-DOZEN:r1-C"
      },
      {
        "text": "\\(156\\)",
        "correct": true,
        "feedback": "Correct. \\(13\\) dozen is \\(13 × 12 = 156\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting in dozens.",
    "forward": "In Chapter 4 these tables lead to factors and multiples.",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOZEN:r1-A",
        "description": "Chose \\(130\\)",
        "rootCause": "Dozen Counted as Ten (Unit Conversion) — That counts a dozen as ten.",
        "remediation": "\\(13\\) dozen is \\(13 × 12 = 156\\)."
      },
      {
        "misconceptionId": "G4-SPLIT:r1-B",
        "description": "Chose \\(166\\)",
        "rootCause": "Partial Product Missed or Misplaced — Added the two partial products with a carry that nothing makes, writing \\(26 + 130\\) as \\(166\\) instead of \\(156\\).",
        "remediation": "Split the number by place, multiply every part, and add all the parts; the tens row ends in 0."
      },
      {
        "misconceptionId": "G4-DOZEN:r1-C",
        "description": "Chose \\(144\\)",
        "rootCause": "Dozen Counted as Ten (Unit Conversion) — Counted one dozen too few, \\(12 × 12 = 144\\) instead of \\(13 × 12 = 156\\).",
        "remediation": "A dozen is 12, not 10: multiply the number of dozens by 12."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "question": "₹ \\(110\\) in a savings jar is shared equally between two sisters. How much does each get?",
    "options": [
      {
        "text": "₹ \\(50\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(50\\). That drops the leftover five instead of writing it in the ones place. Half of \\(110\\) is \\(55\\): the leftover ten becomes five ones.",
        "misconceptionId": "G4-REMAINDER:r2-A"
      },
      {
        "text": "₹ \\(220\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(220\\). That doubles where the question halves. Half of \\(110\\) is \\(55\\): the leftover ten becomes five ones.",
        "misconceptionId": "G4-REMAINDER:r2-B"
      },
      {
        "text": "₹ \\(0\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(0\\). That halves each digit on its own, so the five in the middle is lost. Half of \\(110\\) is \\(55\\): the leftover ten becomes five ones.",
        "misconceptionId": "G4-PARTIAL:r2-C"
      },
      {
        "text": "₹ \\(55\\)",
        "correct": true,
        "feedback": "Correct. Half of \\(110\\) is \\(55\\): the leftover ten becomes five ones."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for halving a multiple of ten whose half ends in five.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REMAINDER:r2-A",
        "description": "Chose ₹ \\(50\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — That drops the leftover five instead of writing it in the ones place.",
        "remediation": "Half of \\(110\\) is \\(55\\): the leftover ten becomes five ones."
      },
      {
        "misconceptionId": "G4-REMAINDER:r2-B",
        "description": "Chose ₹ \\(220\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — That doubles where the question halves.",
        "remediation": "Half of \\(110\\) is \\(55\\): the leftover ten becomes five ones."
      },
      {
        "misconceptionId": "G4-PARTIAL:r2-C",
        "description": "Chose ₹ \\(0\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — That halves each digit on its own, so the five in the middle is lost.",
        "remediation": "Half of \\(110\\) is \\(55\\): the leftover ten becomes five ones."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "question": "\\(56\\) is the product of which pair? Neither number is \\(1\\).",
    "options": [
      {
        "text": "\\(36\\) and \\(20\\)",
        "correct": false,
        "feedback": "Chose \\(36\\) and \\(20\\). That picks a pair that adds to the number instead of multiplying to it. \\(7 × 8 = 56\\), and no other pair between \\(2\\) and \\(12\\) makes \\(56\\).",
        "misconceptionId": "G4-OPSWAP:r3-A"
      },
      {
        "text": "\\(7\\) and \\(8\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 8 = 56\\), and no other pair between \\(2\\) and \\(12\\) makes \\(56\\)."
      },
      {
        "text": "\\(8\\) and \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(8\\) and \\(9\\). That takes both numbers of the pair one step up, so the product is too big. \\(7 × 8 = 56\\), and no other pair between \\(2\\) and \\(12\\) makes \\(56\\).",
        "misconceptionId": "G4-STEPCOUNT:r3-C"
      },
      {
        "text": "\\(7\\) and \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(7\\) and \\(9\\). That picks a pair one table row off, so the product is close but wrong. \\(7 × 8 = 56\\), and no other pair between \\(2\\) and \\(12\\) makes \\(56\\).",
        "misconceptionId": "G4-TABLES:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a pair of numbers that multiply to a given number.",
    "forward": "In Chapter 4 a pair like this is called a factor pair.",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:r3-A",
        "description": "Chose \\(36\\) and \\(20\\)",
        "rootCause": "Wrong Operation Substituted — That picks a pair that adds to the number instead of multiplying to it.",
        "remediation": "\\(7 × 8 = 56\\), and no other pair between \\(2\\) and \\(12\\) makes \\(56\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:r3-C",
        "description": "Chose \\(8\\) and \\(9\\)",
        "rootCause": "Counting Pattern Step Misapplied — That takes both numbers of the pair one step up, so the product is too big.",
        "remediation": "\\(7 × 8 = 56\\), and no other pair between \\(2\\) and \\(12\\) makes \\(56\\)."
      },
      {
        "misconceptionId": "G4-TABLES:r3-D",
        "description": "Chose \\(7\\) and \\(9\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That picks a pair one table row off, so the product is close but wrong.",
        "remediation": "\\(7 × 8 = 56\\), and no other pair between \\(2\\) and \\(12\\) makes \\(56\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "A temple festival sweet uses \\(223\\) grams of jaggery for one batch. How much is needed for \\(6\\) batches?",
    "options": [
      {
        "text": "\\(1561\\) grams",
        "correct": false,
        "feedback": "Chose \\(1561\\) grams. That scales by the wrong number of times. One batch takes \\(223\\) grams, so \\(6\\) batches take \\(1338\\) grams \\((6 × 223)\\).",
        "misconceptionId": "G4-WRONGOP:r4-A"
      },
      {
        "text": "\\(1338\\) grams",
        "correct": true,
        "feedback": "Correct. One batch takes \\(223\\) grams, so \\(6\\) batches take \\(1338\\) grams \\((6 × 223)\\)."
      },
      {
        "text": "\\(229\\) grams",
        "correct": false,
        "feedback": "Chose \\(229\\) grams. That adds the scaling number instead of multiplying by it. One batch takes \\(223\\) grams, so \\(6\\) batches take \\(1338\\) grams \\((6 × 223)\\).",
        "misconceptionId": "G4-OPSWAP:r4-C"
      },
      {
        "text": "\\(1348\\) grams",
        "correct": false,
        "feedback": "Chose \\(1348\\) grams. Carried \\(2\\) instead of \\(1\\) out of \\(6 × 3 = 18\\), so the tens gave \\(12 + 2 = 14\\) and the answer read \\(1348\\) instead of \\(1338\\).",
        "misconceptionId": "G4-CARRY:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for scaling an amount up by a whole number of times.",
    "forward": "In Chapter 5 scaling leads to finding parts of an amount.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r4-A",
        "description": "Chose \\(1561\\) grams",
        "rootCause": "Wrong Operation Substituted — That scales by the wrong number of times.",
        "remediation": "One batch takes \\(223\\) grams, so \\(6\\) batches take \\(1338\\) grams \\((6 × 223)\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:r4-C",
        "description": "Chose \\(229\\) grams",
        "rootCause": "Wrong Operation Substituted — That adds the scaling number instead of multiplying by it.",
        "remediation": "One batch takes \\(223\\) grams, so \\(6\\) batches take \\(1338\\) grams \\((6 × 223)\\)."
      },
      {
        "misconceptionId": "G4-CARRY:r4-D",
        "description": "Chose \\(1348\\) grams",
        "rootCause": "Carry Missed or Doubled When Adding — Carried \\(2\\) instead of \\(1\\) out of \\(6 × 3 = 18\\), so the tens gave \\(12 + 2 = 14\\) and the answer read \\(1348\\) instead of \\(1338\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "Division",
    "question": "To split \\(160\\) into \\(7\\) equal parts, a learner writes: Step 1: dividing, \\(22\\) whole groups are counted; Step 2: after those groups, \\(6\\) is still unplaced; Step 3: testing it back: \\(7\\) times \\(22\\), then \\(6\\) more, gives \\(160\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": true,
        "feedback": "Correct. Every step is right: each line follows from the one before, so there is no mistake."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct: every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G4-STEP:r5-B"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is correct: every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G4-STEP:r5-C"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct: every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G4-STEP:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked division.",
    "forward": "In Chapter 5 equal sharing leads to finding parts of quantities.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:r5-B",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: every step follows from the one before, so there is no mistake.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:r5-C",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is correct: every step follows from the one before, so there is no mistake.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:r5-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: every step follows from the one before, so there is no mistake.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "A shelf holds \\(16\\) boxes of \\(34\\) chalk sticks. How many sticks is that?",
    "options": [
      {
        "text": "\\(548\\)",
        "correct": false,
        "feedback": "Chose \\(548\\). Took \\(4 × 6\\) as \\(28\\), so \\(16 × 4\\) came to \\(68\\) and \\(480 + 68 = 548\\) instead of \\(480 + 64 = 544\\).",
        "misconceptionId": "G4-TABLES:r6-A"
      },
      {
        "text": "\\(112\\)",
        "correct": false,
        "feedback": "Chose \\(112\\). That writes the tens partial product without its end zero. \\(16 × 4 = 64\\) and \\(16 × 30 = 480\\); added, \\(544\\).",
        "misconceptionId": "G4-SPLIT:r6-B"
      },
      {
        "text": "\\(544\\)",
        "correct": true,
        "feedback": "Correct. \\(16 × 4 = 64\\) and \\(16 × 30 = 480\\); added, \\(544\\)."
      },
      {
        "text": "\\(444\\)",
        "correct": false,
        "feedback": "Chose \\(444\\). Added the two partial products but dropped the carry out of the tens, writing \\(64 + 480\\) as \\(444\\) instead of \\(544\\).",
        "misconceptionId": "G4-SPLIT:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying two two-digit numbers by partial products.",
    "forward": "In Chapter 12 two-digit products appear inside longer problems.",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:r6-A",
        "description": "Chose \\(548\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(4 × 6\\) as \\(28\\), so \\(16 × 4\\) came to \\(68\\) and \\(480 + 68 = 548\\) instead of \\(480 + 64 = 544\\).",
        "remediation": "Say the table fact slowly or count up in the table, then check it with the inverse."
      },
      {
        "misconceptionId": "G4-SPLIT:r6-B",
        "description": "Chose \\(112\\)",
        "rootCause": "Partial Product Missed or Misplaced — That writes the tens partial product without its end zero.",
        "remediation": "\\(16 × 4 = 64\\) and \\(16 × 30 = 480\\); added, \\(544\\)."
      },
      {
        "misconceptionId": "G4-SPLIT:r6-D",
        "description": "Chose \\(444\\)",
        "rootCause": "Partial Product Missed or Misplaced — Added the two partial products but dropped the carry out of the tens, writing \\(64 + 480\\) as \\(444\\) instead of \\(544\\).",
        "remediation": "Split the number by place, multiply every part, and add all the parts; the tens row ends in 0."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "Find the missing number: □ × \\(6 = 210\\).",
    "options": [
      {
        "text": "\\(204\\)",
        "correct": false,
        "feedback": "Chose \\(204\\). That takes the known factor away instead of dividing by it. \\(210 ÷ 6 = 35\\), because \\(6 × 35 = 210\\).",
        "misconceptionId": "G4-OPSWAP:r7-A"
      },
      {
        "text": "\\(37\\)",
        "correct": false,
        "feedback": "Chose \\(37\\). Took \\(30 ÷ 6\\) as \\(7\\) at the last step, giving \\(37\\) instead of \\(35\\), when \\(6 × 35 = 210\\).",
        "misconceptionId": "G4-TABLES:r7-B"
      },
      {
        "text": "\\(210\\)",
        "correct": false,
        "feedback": "Chose \\(210\\). Wrote the product down again instead of sharing it into \\(6\\), when \\(210 ÷ 6 = 35\\).",
        "misconceptionId": "G4-WRONGOP:r7-C"
      },
      {
        "text": "\\(35\\)",
        "correct": true,
        "feedback": "Correct. \\(210 ÷ 6 = 35\\), because \\(6 × 35 = 210\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the missing number in a multiplication sentence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:r7-A",
        "description": "Chose \\(204\\)",
        "rootCause": "Wrong Operation Substituted — That takes the known factor away instead of dividing by it.",
        "remediation": "\\(210 ÷ 6 = 35\\), because \\(6 × 35 = 210\\)."
      },
      {
        "misconceptionId": "G4-TABLES:r7-B",
        "description": "Chose \\(37\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(30 ÷ 6\\) as \\(7\\) at the last step, giving \\(37\\) instead of \\(35\\), when \\(6 × 35 = 210\\).",
        "remediation": "Say the table fact slowly or count up in the table, then check it with the inverse."
      },
      {
        "misconceptionId": "G4-WRONGOP:r7-C",
        "description": "Chose \\(210\\)",
        "rootCause": "Wrong Operation Substituted — Wrote the product down again instead of sharing it into \\(6\\), when \\(210 ÷ 6 = 35\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "For a shop bill a learner multiplies \\(34\\) by \\(4\\). Step 1: \\(16\\) is put down for \\(4 × 4\\); Step 2: \\(13\\) is put down for \\(3 × 4\\) plus the carry \\(1\\); Step 3: the bill comes to \\(146\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Checks the tens and finds \\(3 × 4 + 1 = 13\\), which is right, so Step 2 is picked anyway. The first mistake is Step 3, where the parts make \\(136\\), not \\(146\\).",
        "misconceptionId": "G4-STEP:r8-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 3 is wrong: the parts make \\(136\\), not \\(146\\).",
        "misconceptionId": "G4-STEP:r8-B"
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 3: the parts make \\(136\\), not \\(146\\)."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Expects the whole product at Step 1 and finds \\(16\\) too small. Step 1 only puts down the ones part, \\(4 × 4 = 16\\); the first mistake is Step 3, where the parts make \\(136\\), not \\(146\\).",
        "misconceptionId": "G4-STEP:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked multiplication.",
    "forward": "In Chapter 12 the column method is used inside problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:r8-A",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Checks the tens and finds \\(3 × 4 + 1 = 13\\), which is right, so Step 2 is picked anyway.",
        "remediation": "The first mistake is Step 3, where the parts make \\(136\\), not \\(146\\)."
      },
      {
        "misconceptionId": "G4-STEP:r8-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 3 is wrong: the parts make \\(136\\), not \\(146\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:r8-D",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Expects the whole product at Step 1 and finds \\(16\\) too small.",
        "remediation": "Step 1 only puts down the ones part, \\(4 × 4 = 16\\); the first mistake is Step 3, where the parts make \\(136\\), not \\(146\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "question": "One post-office sack holds \\(28\\) letters and another \\(7\\). The first holds how many times as many?",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). That recalls one table fact wrongly while dividing. \\(28 ÷ 7 = 4\\), so \\(28\\) is \\(4\\) times \\(7\\).",
        "misconceptionId": "G4-TABLES:r9-A"
      },
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(28 ÷ 7 = 4\\), so \\(28\\) is \\(4\\) times \\(7\\)."
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Wrote the answer one place to the left, so \\(28 ÷ 7 = 4\\) was set down as \\(40\\).",
        "misconceptionId": "G4-PLACEVALUE:r9-C"
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). That finds the difference of the two numbers. \\(28 ÷ 7 = 4\\), so \\(28\\) is \\(4\\) times \\(7\\).",
        "misconceptionId": "G4-WRONGOP:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how many times one number is of another.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:r9-A",
        "description": "Chose \\(6\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That recalls one table fact wrongly while dividing.",
        "remediation": "\\(28 ÷ 7 = 4\\), so \\(28\\) is \\(4\\) times \\(7\\)."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:r9-C",
        "description": "Chose \\(40\\)",
        "rootCause": "Place Value Confused (Digit Value) — Wrote the answer one place to the left, so \\(28 ÷ 7 = 4\\) was set down as \\(40\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-WRONGOP:r9-D",
        "description": "Chose \\(21\\)",
        "rootCause": "Wrong Operation Substituted — That finds the difference of the two numbers.",
        "remediation": "\\(28 ÷ 7 = 4\\), so \\(28\\) is \\(4\\) times \\(7\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "question": "A village mela stall charges ₹ \\(25\\) a ride. What do \\(12\\) rides cost?",
    "options": [
      {
        "text": "₹ \\(75\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(75\\). That takes a quarter of the hundreds twice over instead of once. \\(12 × 100 = 1200\\), and a quarter of that is \\(300\\).",
        "misconceptionId": "G4-DOUBLE:r10-A"
      },
      {
        "text": "₹ \\(300\\)",
        "correct": true,
        "feedback": "Correct. \\(12 × 100 = 1200\\), and a quarter of that is \\(300\\)."
      },
      {
        "text": "₹ \\(240\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(240\\). That uses twenty of the twenty-five and forgets the five. \\(12 × 100 = 1200\\), and a quarter of that is \\(300\\).",
        "misconceptionId": "G4-INCOMPLETE:r10-C"
      },
      {
        "text": "₹ \\(37\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(37\\). That adds \\(25\\) instead of multiplying by it. \\(12 × 100 = 1200\\), and a quarter of that is \\(300\\).",
        "misconceptionId": "G4-OPSWAP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying by \\(25\\) through quarters of a hundred.",
    "forward": "In Chapter 12 quick multiplications like this save time in long problems.",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOUBLE:r10-A",
        "description": "Chose ₹ \\(75\\)",
        "rootCause": "Number Counted Twice or Left Out — That takes a quarter of the hundreds twice over instead of once.",
        "remediation": "\\(12 × 100 = 1200\\), and a quarter of that is \\(300\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r10-C",
        "description": "Chose ₹ \\(240\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That uses twenty of the twenty-five and forgets the five.",
        "remediation": "\\(12 × 100 = 1200\\), and a quarter of that is \\(300\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:r10-D",
        "description": "Chose ₹ \\(37\\)",
        "rootCause": "Wrong Operation Substituted — That adds \\(25\\) instead of multiplying by it.",
        "remediation": "\\(12 × 100 = 1200\\), and a quarter of that is \\(300\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "A ₹ \\(520\\) mela fee is to be met by \\(5\\) stalls in equal parts. How much falls to one stall?",
    "options": [
      {
        "text": "₹ \\(130\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(130\\). Divided by \\(4\\) instead of \\(5\\), \\(520 ÷ 4 = 130\\). \\(520 ÷ 5 = 104\\), because \\(5 × 104 = 520\\).",
        "misconceptionId": "G4-WRONGOP:r11-A"
      },
      {
        "text": "₹ \\(525\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(525\\). That adds the two numbers of the story. \\(520 ÷ 5 = 104\\), because \\(5 × 104 = 520\\).",
        "misconceptionId": "G4-WRONGOP:r11-B"
      },
      {
        "text": "₹ \\(114\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(114\\). That recalls one table fact wrongly in the working. \\(520 ÷ 5 = 104\\), because \\(5 × 104 = 520\\).",
        "misconceptionId": "G4-TABLES:r11-C"
      },
      {
        "text": "₹ \\(104\\)",
        "correct": true,
        "feedback": "Correct. \\(520 ÷ 5 = 104\\), because \\(5 × 104 = 520\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for sharing a count or an amount equally.",
    "forward": "In Chapter 5 equal sharing becomes finding a part of a quantity.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r11-A",
        "description": "Chose ₹ \\(130\\)",
        "rootCause": "Wrong Operation Substituted — Divided by \\(4\\) instead of \\(5\\), \\(520 ÷ 4 = 130\\).",
        "remediation": "\\(520 ÷ 5 = 104\\), because \\(5 × 104 = 520\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:r11-B",
        "description": "Chose ₹ \\(525\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers of the story.",
        "remediation": "\\(520 ÷ 5 = 104\\), because \\(5 × 104 = 520\\)."
      },
      {
        "misconceptionId": "G4-TABLES:r11-C",
        "description": "Chose ₹ \\(114\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That recalls one table fact wrongly in the working.",
        "remediation": "\\(520 ÷ 5 = 104\\), because \\(5 × 104 = 520\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C4",
    "clusterName": "Division",
    "question": "Crates hold \\(3\\) bottles each. Packing \\(65\\) bottles, how many are left outside the full crates?",
    "options": [
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). That swaps the quotient and the remainder. \\(3 × 21 = 63\\) and \\(65 − 63 = 2\\), so \\(65 ÷ 3 = 21\\) \\(r\\) \\(2\\).",
        "misconceptionId": "G4-REMAINDER:r12-A"
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). Counted one crate too many and took the difference, \\(22 × 3 = 66\\) and \\(66 − 65 = 1\\), instead of \\(21 × 3 = 63\\) with \\(65 − 63 = 2\\).",
        "misconceptionId": "G4-COUNT:r12-B"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). That stops one group early, so the remainder is bigger than the divisor. \\(3 × 21 = 63\\) and \\(65 − 63 = 2\\), so \\(65 ÷ 3 = 21\\) \\(r\\) \\(2\\).",
        "misconceptionId": "G4-REMAINDER:r12-C"
      },
      {
        "text": "\\(2\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × 21 = 63\\) and \\(65 − 63 = 2\\), so \\(65 ÷ 3 = 21\\) \\(r\\) \\(2\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a quotient with its remainder.",
    "forward": "In Chapter 5 the leftover is written as a part of one whole instead.",
    "misconceptions": [
      {
        "misconceptionId": "G4-REMAINDER:r12-A",
        "description": "Chose \\(21\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — That swaps the quotient and the remainder.",
        "remediation": "\\(3 × 21 = 63\\) and \\(65 − 63 = 2\\), so \\(65 ÷ 3 = 21\\) \\(r\\) \\(2\\)."
      },
      {
        "misconceptionId": "G4-COUNT:r12-B",
        "description": "Chose \\(1\\)",
        "rootCause": "Counting Off-By-One — Counted one crate too many and took the difference, \\(22 × 3 = 66\\) and \\(66 − 65 = 1\\), instead of \\(21 × 3 = 63\\) with \\(65 − 63 = 2\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G4-REMAINDER:r12-C",
        "description": "Chose \\(5\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — That stops one group early, so the remainder is bigger than the divisor.",
        "remediation": "\\(3 × 21 = 63\\) and \\(65 − 63 = 2\\), so \\(65 ÷ 3 = 21\\) \\(r\\) \\(2\\)."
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
  title: "Multiplication and Division — Advanced Core",
  subtitle: "Grade 4 · Level 2 · Advanced Core",
  description: "Table facts and what multiplying means, written multiplication, quick strategies and estimating, division with and without remainders, and problems in context — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The diagnostic that follows is not timed. Many questions now take two steps: for example, multiply and then add, or divide and then count the leftover. Write each step on paper before you choose. Divisions here may leave something over. A remainder is written like 5 r 3: the whole-number answer, then the leftover. A box like □ stands for a missing number. Most wrong options come from a common slip, so reading the feedback after each question is part of the work.</p><p>You will meet all six topics, mixed together.</p>",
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
