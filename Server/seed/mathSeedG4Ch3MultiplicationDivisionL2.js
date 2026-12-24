// Multiplication and Division — Grade 4, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch03-level-2.json (v4 text bank) by seed/tools/convertG4Json.js.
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
        "feedback": "Chose \\(95\\). That adds one of the equal numbers wrongly, so the total is out by a little. \\(5\\) groups of \\(17\\) make \\(5 × 17 = 85\\).",
        "misconceptionId": "G4-WRONGOP:w1-C"
      },
      {
        "text": "\\(102\\)",
        "correct": false,
        "feedback": "Chose \\(102\\). That counts one of the equal addends twice over. \\(5\\) groups of \\(17\\) make \\(5 × 17 = 85\\).",
        "misconceptionId": "G4-DOUBLE:w1-D"
      }
    ],
    "retryHint": "Count the equal groups, then multiply the size of one group by how many there are.",
    "backward": "Adding the same two-digit number again and again five times to see equal groups, from earlier years.",
    "forward": "In Chapter 4 these tables lead to factors and multiples.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:w1-B",
        "description": "Chose \\(22\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers of the sentence.",
        "remediation": "\\(5\\) groups of \\(17\\) make \\(5 × 17 = 85\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:w1-C",
        "description": "Chose \\(95\\)",
        "rootCause": "Wrong Operation Substituted — That adds one of the equal numbers wrongly, so the total is out by a little.",
        "remediation": "\\(5\\) groups of \\(17\\) make \\(5 × 17 = 85\\)."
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
    "backward": "Using the six times table to find how many sixes fit into twenty-four, from earlier years.",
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
        "feedback": "Chose \\(350\\). That gets the last addition of the two multiplied parts wrong. \\(60 × 5 = 300\\) and \\(8 × 5 = 40\\); together \\(340\\).",
        "misconceptionId": "G4-OTHER:w3-B"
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
    "backward": "Multiplying the tens and the ones separately by five and adding the two partial answers, from earlier years.",
    "forward": "In Chapter 12 splitting by place is one of the steps you choose between.",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:w3-A",
        "description": "Chose \\(308\\)",
        "rootCause": "Wrong Operation Substituted — That keeps one part whole instead of multiplying it, then puts the two together.",
        "remediation": "\\(60 × 5 = 300\\) and \\(8 × 5 = 40\\); together \\(340\\)."
      },
      {
        "misconceptionId": "G4-OTHER:w3-B",
        "description": "Chose \\(350\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That gets the last addition of the two multiplied parts wrong.",
        "remediation": "\\(60 × 5 = 300\\) and \\(8 × 5 = 40\\); together \\(340\\)."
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
        "feedback": "Chose \\(165\\). That writes one digit of the product wrong, so the answer is out in one place. \\(5 × 31 = 155\\).",
        "misconceptionId": "G4-TABLES:w4-B"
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
        "feedback": "Chose \\(186\\). That counts one group too many or too few. \\(5 × 31 = 155\\).",
        "misconceptionId": "G4-TABLES:w4-D"
      }
    ],
    "retryHint": "Multiply the number of groups by the size of one group.",
    "backward": "Seeing five equal shelves of thirty-one tins as thirty-one added five times, from earlier years.",
    "forward": "In Chapter 12 these stories grow into problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:w4-B",
        "description": "Chose \\(165\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That writes one digit of the product wrong, so the answer is out in one place.",
        "remediation": "\\(5 × 31 = 155\\)."
      },
      {
        "misconceptionId": "G4-COUNT:w4-C",
        "description": "Chose \\(160\\)",
        "rootCause": "Counting Off-By-One — That counts the groups right but puts one item too many in each group.",
        "remediation": "\\(5 × 31 = 155\\)."
      },
      {
        "misconceptionId": "G4-TABLES:w4-D",
        "description": "Chose \\(186\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That counts one group too many or too few.",
        "remediation": "\\(5 × 31 = 155\\)."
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
        "feedback": "Chose \\(1000\\). That is ten times too large or too small. Half of \\(200\\) is \\(100\\).",
        "misconceptionId": "G4-PLACEVALUE:w5-A"
      },
      {
        "text": "\\(100\\)",
        "correct": true,
        "feedback": "Correct. Half of \\(200\\) is \\(100\\)."
      },
      {
        "text": "\\(400\\)",
        "correct": false,
        "feedback": "Chose \\(400\\). That halves where the question doubles, or the reverse. Half of \\(200\\) is \\(100\\).",
        "misconceptionId": "G4-OTHER:w5-C"
      },
      {
        "text": "\\(110\\)",
        "correct": false,
        "feedback": "Chose \\(110\\). That gets one place wrong in the doubling or halving, so the answer is out by a little. Half of \\(200\\) is \\(100\\).",
        "misconceptionId": "G4-OTHER:w5-D"
      }
    ],
    "retryHint": "Work place by place and regroup: doubling can carry, halving can leave a ten to share.",
    "backward": "Halving two hundreds by knowing half of two is one and keeping the place value, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:w5-A",
        "description": "Chose \\(1000\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is ten times too large or too small.",
        "remediation": "Half of \\(200\\) is \\(100\\)."
      },
      {
        "misconceptionId": "G4-OTHER:w5-C",
        "description": "Chose \\(400\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That halves where the question doubles, or the reverse.",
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
    "backward": "Writing a multiplication from a division fact built from the same three numbers, from earlier years.",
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
        "feedback": "Chose \\(216\\). That adds the two numbers of the fact. \\(8 × 26 = 208\\) read backwards gives \\(208 ÷ 8 = 26\\).",
        "misconceptionId": "G4-WRONGOP:w7-A"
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
    "backward": "Undoing a multiplication by division when the product is a three-digit number, from earlier years.",
    "forward": "In Chapter 5 the inverse links sharing to parts of a quantity.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:w7-A",
        "description": "Chose \\(216\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers of the fact.",
        "remediation": "\\(8 × 26 = 208\\) read backwards gives \\(208 ÷ 8 = 26\\)."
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
        "feedback": "Chose ₹ \\(39\\). That recalls one table fact wrongly in the multiplication. \\(3\\) × ₹ \\(17\\) = ₹ \\(51\\), and ₹ \\(100\\) − ₹ \\(51\\) = ₹ \\(49\\).",
        "misconceptionId": "G4-TABLES:w8-A"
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
    "backward": "Subtracting a two-digit amount from one hundred to find change in rupees, from Ch2.",
    "forward": "In Chapter 12 money problems join all four operations.",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:w8-A",
        "description": "Chose ₹ \\(39\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That recalls one table fact wrongly in the multiplication.",
        "remediation": "\\(3\\) × ₹ \\(17\\) = ₹ \\(51\\), and ₹ \\(100\\) − ₹ \\(51\\) = ₹ \\(49\\)."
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
    "backward": "Using the opposite operation to return to the starting number as when checking a subtraction by adding, from Ch2.",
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
    "backward": "Listing the five and ten times table facts to find a pair that makes fifty, from earlier years.",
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
    "backward": "Comparing two products of two digits by looking at their tens digits first, from Ch1.",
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
        "feedback": "Chose ₹ \\(108\\). That recalls one table fact wrongly in the first step. One costs ₹ \\(48 ÷ 3\\) = ₹ \\(16\\), so \\(6\\) cost \\(6\\) × ₹ \\(16\\) = ₹ \\(96\\).",
        "misconceptionId": "G4-TABLES:d4-D"
      }
    ],
    "backward": "Finding the price of one item by equal sharing and then scaling it up to more items, from earlier years.",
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
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That recalls one table fact wrongly in the first step.",
        "remediation": "One costs ₹ \\(48 ÷ 3\\) = ₹ \\(16\\), so \\(6\\) cost \\(6\\) × ₹ \\(16\\) = ₹ \\(96\\)."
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
        "feedback": "Chose Step 3. Step 3 is not the first wrong step: the first mistake is already in Step 2, where the carry \\(2\\) from the ones is left out: the tens give \\(14 + 2 = 16\\).",
        "misconceptionId": "G4-STEP:d5-B"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct; the first mistake comes later, in Step 2, where the carry \\(2\\) from the ones is left out: the tens give \\(14 + 2 = 16\\).",
        "misconceptionId": "G4-STEP:d5-C"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 2 is wrong: the carry \\(2\\) from the ones is left out: the tens give \\(14 + 2 = 16\\).",
        "misconceptionId": "G4-STEP:d5-D"
      }
    ],
    "backward": "Checking each line of a column calculation for a missing carry as in column addition, from Ch2.",
    "forward": "In Chapter 12 the column method is used inside problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d5-B",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is not the first wrong step: the first mistake is already in Step 2, where the carry \\(2\\) from the ones is left out: the tens give \\(14 + 2 = 16\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d5-C",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct; the first mistake comes later, in Step 2, where the carry \\(2\\) from the ones is left out: the tens give \\(14 + 2 = 16\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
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
        "text": "No, because \\(57 × 7\\) must be more than \\(400\\)",
        "correct": false,
        "feedback": "Chose \"No, because \\(57 × 7\\) must be more than \\(400\\)\". That rounds \\(57\\) up to \\(60\\) and then treats the bigger estimate as a floor; rounding up lifts the estimate above the true value, and \\(57 × 7 = 399\\).",
        "misconceptionId": "G4-ROUND:d6-A"
      },
      {
        "text": "No, it is too far from the estimate",
        "correct": false,
        "feedback": "Chose \"No, it is too far from the estimate\". That rejects an answer that the estimate puts close. \\(57\\) is about \\(60\\), so \\(57 × 7\\) is about \\(420\\), and \\(399\\) is close to the estimate.",
        "misconceptionId": "G4-ROUND:d6-B"
      },
      {
        "text": "Yes, \\(60 × 7 = 420\\) is close to \\(399\\)",
        "correct": true,
        "feedback": "Correct. \\(57\\) is about \\(60\\), so \\(57 × 7\\) is about \\(420\\), and \\(399\\) sits close to that estimate."
      },
      {
        "text": "There is no way to tell without working it out exactly",
        "correct": false,
        "feedback": "Chose \"There is no way to tell without working it out exactly\". That says an estimate cannot decide it, when rounding the numbers is enough. \\(57\\) is about \\(60\\), so \\(57 × 7\\) is about \\(420\\), and \\(399\\) is close to the estimate.",
        "misconceptionId": "G4-ROUND:d6-D"
      }
    ],
    "backward": "Rounding a two-digit number such as fifty-seven to the nearest ten to make an easy estimate, from Ch1.",
    "forward": "In Chapter 12 estimating first tells you whether a long answer can be right.",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d6-A",
        "description": "Chose No, because \\(57 × 7\\) must be more than \\(400\\)",
        "rootCause": "Rounding or Significant Figures Error — Because \\(57 × 7\\) must be more than \\(400\\)\".",
        "remediation": "That rounds \\(57\\) up to \\(60\\) and then treats the bigger estimate as a floor; rounding up lifts the estimate above the true value, and \\(57 × 7 = 399\\)."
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
    "backward": "Splitting a two-digit number into tens and ones and writing each partial multiplication, from earlier years.",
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
    "backward": "Sharing fifty-three bottles into groups of seven using the seven times table and finding the leftover, from earlier years.",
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
    "backward": "Comparing three-digit numbers by looking at the hundreds digit first and then the tens, from Ch1.",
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
        "feedback": "Chose \\(2400\\). That rounds up where the number rounds down, or the reverse. \\(877\\) rounds to \\(900\\), and \\(900 × 3 = 2700\\).",
        "misconceptionId": "G4-ROUND:d10-D"
      }
    ],
    "backward": "Rounding a three-digit number to the nearest hundred by looking at the tens digit, from Ch1.",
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
        "rootCause": "Rounding or Significant Figures Error — That rounds up where the number rounds down, or the reverse.",
        "remediation": "\\(877\\) rounds to \\(900\\), and \\(900 × 3 = 2700\\)."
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
    "backward": "Dividing with a remainder and noticing that leftover people still need one more group, from earlier years.",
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
        "feedback": "Chose ₹ \\(336\\). That counts one dozen too many or too few. \\(8\\) dozen is \\(8 × 12 = 96\\), and \\(96\\) × ₹ \\(4\\) = ₹ \\(384\\).",
        "misconceptionId": "G4-DOZEN:d12-D"
      }
    ],
    "backward": "Knowing that a dozen is twelve and multiplying a two-digit number by a one-digit price, from earlier years.",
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
        "rootCause": "Dozen Counted as Ten (Unit Conversion) — That counts one dozen too many or too few.",
        "remediation": "\\(8\\) dozen is \\(8 × 12 = 96\\), and \\(96\\) × ₹ \\(4\\) = ₹ \\(384\\)."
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
    "backward": "Multiplying by one hundred and then halving twice to find a quarter, from earlier years.",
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
        "feedback": "Chose \\(24\\) \\(r\\) \\(1\\). That stops one group early or late, and bends the leftover to match. \\(4 × 23 = 92\\) and \\(93 − 92 = 1\\), so \\(93 ÷ 4 = 23\\) \\(r\\) \\(1\\).",
        "misconceptionId": "G4-REMAINDER:d14-C"
      },
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). That drops the remainder. \\(4 × 23 = 92\\) and \\(93 − 92 = 1\\), so \\(93 ÷ 4 = 23\\) \\(r\\) \\(1\\).",
        "misconceptionId": "G4-REMAINDER:d14-D"
      }
    ],
    "backward": "Dividing by four with the four times table and writing what is left over, from earlier years.",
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
        "rootCause": "Remainder Dropped or Misplaced (Division) — That stops one group early or late, and bends the leftover to match.",
        "remediation": "\\(4 × 23 = 92\\) and \\(93 − 92 = 1\\), so \\(93 ÷ 4 = 23\\) \\(r\\) \\(1\\)."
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
        "feedback": "Chose \\(19\\). That writes one digit of the working wrongly, so the answer is out by a little. \\(119 ÷ 7 = 17\\), because \\(7 × 17 = 119\\).",
        "misconceptionId": "G4-TABLES:d15-A"
      },
      {
        "text": "\\(119\\)",
        "correct": false,
        "feedback": "Chose \\(119\\). That works one side out and gives that as the missing number. \\(119 ÷ 7 = 17\\), because \\(7 × 17 = 119\\).",
        "misconceptionId": "G4-MISSINGPART:d15-B"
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
    "backward": "Finding an unknown factor by dividing the product by seven using the seven times table, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:d15-A",
        "description": "Chose \\(19\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That writes one digit of the working wrongly, so the answer is out by a little.",
        "remediation": "\\(119 ÷ 7 = 17\\), because \\(7 × 17 = 119\\)."
      },
      {
        "misconceptionId": "G4-MISSINGPART:d15-B",
        "description": "Chose \\(119\\)",
        "rootCause": "Missing Part Found With the Wrong Operation — That works one side out and gives that as the missing number.",
        "remediation": "\\(119 ÷ 7 = 17\\), because \\(7 × 17 = 119\\)."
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
    "backward": "Carrying the tens when multiplying the ones digit by eight in a column, from earlier years.",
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
        "feedback": "Chose \\(721\\) grams. That slips one place in the written multiplication, so the answer is ten out. One batch takes \\(237\\) grams, so \\(3\\) batches take \\(711\\) grams \\((3 × 237)\\).",
        "misconceptionId": "G4-ARITH:d17-D"
      }
    ],
    "backward": "Adding the same three-digit number three times with regrouping in columns, from Ch2.",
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
        "misconceptionId": "G4-ARITH:d17-D",
        "description": "Chose \\(721\\) grams",
        "rootCause": "Computation Error — That slips one place in the written multiplication, so the answer is ten out.",
        "remediation": "One batch takes \\(237\\) grams, so \\(3\\) batches take \\(711\\) grams \\((3 × 237)\\)."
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
    "backward": "Comparing two amounts with division by asking how many sixes make eighteen, from earlier years.",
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
        "feedback": "Chose \\(650\\). That puts the answer one place out. Half of \\(130\\) is \\(65\\): the leftover ten becomes five ones.",
        "misconceptionId": "G4-DECIMAL:d19-A"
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
    "backward": "Halving a three-digit number by halving thirteen tens and regrouping the odd ten as ones, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECIMAL:d19-A",
        "description": "Chose \\(650\\)",
        "rootCause": "Decimal Point Shift — That puts the answer one place out.",
        "remediation": "Half of \\(130\\) is \\(65\\): the leftover ten becomes five ones."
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
    "backward": "Multiplying eight by ten and then adding one more group of eight, from earlier years.",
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
        "feedback": "Chose \\(11\\). Multiplying back shows it does not fit: \\(6 × 11 = 66\\), not \\(54\\). \\(54 ÷ 6 = 9\\), because \\(6 × 9 = 54\\).",
        "misconceptionId": "G4-WRONGOP:d21-A"
      },
      {
        "text": "\\(54\\)",
        "correct": false,
        "feedback": "Chose \\(54\\). That works one side out and gives that as the missing number. \\(54 ÷ 6 = 9\\), because \\(6 × 9 = 54\\).",
        "misconceptionId": "G4-MISSINGPART:d21-B"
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
    "backward": "Finding a missing factor by counting up in sixes until reaching fifty-four, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d21-A",
        "description": "Chose \\(11\\)",
        "rootCause": "Wrong Operation Substituted — Multiplying back shows it does not fit: \\(6 × 11 = 66\\), not \\(54\\).",
        "remediation": "\\(54 ÷ 6 = 9\\), because \\(6 × 9 = 54\\)."
      },
      {
        "misconceptionId": "G4-MISSINGPART:d21-B",
        "description": "Chose \\(54\\)",
        "rootCause": "Missing Part Found With the Wrong Operation — That works one side out and gives that as the missing number.",
        "remediation": "\\(54 ÷ 6 = 9\\), because \\(6 × 9 = 54\\)."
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
        "feedback": "Chose \\(119\\). That counts one group too many or too few. \\(714 ÷ 7 = 102\\), because \\(7 × 102 = 714\\).",
        "misconceptionId": "G4-TABLES:d22-B"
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
    "backward": "Sharing seven hundreds then one ten and four ones equally among seven groups, from earlier years.",
    "forward": "In Chapter 5 equal sharing becomes finding a part of a quantity.",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:d22-B",
        "description": "Chose \\(119\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That counts one group too many or too few.",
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
        "feedback": "Chose \\(354\\). That recalls one table fact wrongly inside a partial product. \\(16 × 2 = 32\\) and \\(16 × 20 = 320\\); added, \\(352\\).",
        "misconceptionId": "G4-TABLES:d23-C"
      },
      {
        "text": "\\(352\\)",
        "correct": true,
        "feedback": "Correct. \\(16 × 2 = 32\\) and \\(16 × 20 = 320\\); added, \\(352\\)."
      }
    ],
    "backward": "Adding a three-digit number and a two-digit number in columns with regrouping, from Ch2.",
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
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That recalls one table fact wrongly inside a partial product.",
        "remediation": "\\(16 × 2 = 32\\) and \\(16 × 20 = 320\\); added, \\(352\\)."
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
        "feedback": "Chose Step 3. Step 3 is not the first wrong step: the first mistake is already in Step 1, where \\(190 ÷ 8\\) gives \\(23\\), not \\(33\\).",
        "misconceptionId": "G4-STEP:d24-A"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is not the first wrong step: the first mistake is already in Step 1, where \\(190 ÷ 8\\) gives \\(23\\), not \\(33\\).",
        "misconceptionId": "G4-STEP:d24-B"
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
    "backward": "Checking a worked answer by multiplying back and adding the leftover as in checking subtraction by addition, from Ch2.",
    "forward": "In Chapter 5 equal sharing leads to finding parts of quantities.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d24-A",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is not the first wrong step: the first mistake is already in Step 1, where \\(190 ÷ 8\\) gives \\(23\\), not \\(33\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d24-B",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is not the first wrong step: the first mistake is already in Step 1, where \\(190 ÷ 8\\) gives \\(23\\), not \\(33\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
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
    "question": "A sweet stall sells laddus at ₹ \\(5\\) each. What do \\(7\\) dozen laddus cost? A dozen is \\(12\\).",
    "options": [
      {
        "text": "₹ \\(35\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(35\\). That multiplies the dozens by the price and never counts the twelves. \\(7\\) dozen is \\(7 × 12 = 84\\), and \\(84\\) × ₹ \\(5\\) = ₹ \\(420\\).",
        "misconceptionId": "G4-DOZEN:r1-A"
      },
      {
        "text": "₹ \\(84\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(84\\). That stops after counting the laddus and leaves out the price. \\(7\\) dozen is \\(7 × 12 = 84\\), and \\(84\\) × ₹ \\(5\\) = ₹ \\(420\\).",
        "misconceptionId": "G4-COUNT:r1-B"
      },
      {
        "text": "₹ \\(360\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(360\\). That counts one dozen too many or too few. \\(7\\) dozen is \\(7 × 12 = 84\\), and \\(84\\) × ₹ \\(5\\) = ₹ \\(420\\).",
        "misconceptionId": "G4-DOZEN:r1-C"
      },
      {
        "text": "₹ \\(420\\)",
        "correct": true,
        "feedback": "Correct. \\(7\\) dozen is \\(7 × 12 = 84\\), and \\(84\\) × ₹ \\(5\\) = ₹ \\(420\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting in dozens.",
    "forward": "In Chapter 4 these tables lead to factors and multiples.",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOZEN:r1-A",
        "description": "Chose ₹ \\(35\\)",
        "rootCause": "Dozen Counted as Ten (Unit Conversion) — That multiplies the dozens by the price and never counts the twelves.",
        "remediation": "\\(7\\) dozen is \\(7 × 12 = 84\\), and \\(84\\) × ₹ \\(5\\) = ₹ \\(420\\)."
      },
      {
        "misconceptionId": "G4-COUNT:r1-B",
        "description": "Chose ₹ \\(84\\)",
        "rootCause": "Counting Off-By-One — That stops after counting the laddus and leaves out the price.",
        "remediation": "\\(7\\) dozen is \\(7 × 12 = 84\\), and \\(84\\) × ₹ \\(5\\) = ₹ \\(420\\)."
      },
      {
        "misconceptionId": "G4-DOZEN:r1-C",
        "description": "Chose ₹ \\(360\\)",
        "rootCause": "Dozen Counted as Ten (Unit Conversion) — That counts one dozen too many or too few.",
        "remediation": "\\(7\\) dozen is \\(7 × 12 = 84\\), and \\(84\\) × ₹ \\(5\\) = ₹ \\(420\\)."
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
    "question": "\\(63\\) is the product of which pair of numbers? Both numbers are between \\(2\\) and \\(12\\).",
    "options": [
      {
        "text": "\\(6\\) and \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) and \\(3\\). That reads the two digits of the number as the pair. \\(7 × 9 = 63\\), and no other pair between \\(2\\) and \\(12\\) makes \\(63\\).",
        "misconceptionId": "G4-PAIRS:r3-A"
      },
      {
        "text": "\\(7\\) and \\(9\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 9 = 63\\), and no other pair between \\(2\\) and \\(12\\) makes \\(63\\)."
      },
      {
        "text": "\\(6\\) and \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) and \\(8\\). That takes both numbers of the pair one step down, so the product is too small. \\(7 × 9 = 63\\), and no other pair between \\(2\\) and \\(12\\) makes \\(63\\).",
        "misconceptionId": "G4-STEPCOUNT:r3-C"
      },
      {
        "text": "\\(7\\) and \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(7\\) and \\(8\\). That picks a pair one table row off, so the product is close but wrong. \\(7 × 9 = 63\\), and no other pair between \\(2\\) and \\(12\\) makes \\(63\\).",
        "misconceptionId": "G4-TABLES:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a pair of numbers that multiply to a given number.",
    "forward": "In Chapter 4 a pair like this is called a factor pair.",
    "misconceptions": [
      {
        "misconceptionId": "G4-PAIRS:r3-A",
        "description": "Chose \\(6\\) and \\(3\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That reads the two digits of the number as the pair.",
        "remediation": "\\(7 × 9 = 63\\), and no other pair between \\(2\\) and \\(12\\) makes \\(63\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:r3-C",
        "description": "Chose \\(6\\) and \\(8\\)",
        "rootCause": "Counting Pattern Step Misapplied — That takes both numbers of the pair one step down, so the product is too small.",
        "remediation": "\\(7 × 9 = 63\\), and no other pair between \\(2\\) and \\(12\\) makes \\(63\\)."
      },
      {
        "misconceptionId": "G4-TABLES:r3-D",
        "description": "Chose \\(7\\) and \\(8\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That picks a pair one table row off, so the product is close but wrong.",
        "remediation": "\\(7 × 9 = 63\\), and no other pair between \\(2\\) and \\(12\\) makes \\(63\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "A kitchen uses \\(248\\) millilitres of milk for one batch of kheer. How much milk do \\(4\\) batches need?",
    "options": [
      {
        "text": "\\(1240\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(1240\\) millilitres. That scales by the wrong number of times, using \\(5\\) batches. One batch takes \\(248\\) millilitres, so \\(4\\) batches take \\(992\\) millilitres \\((4 × 248)\\).",
        "misconceptionId": "G4-WRONGOP:r4-A"
      },
      {
        "text": "\\(992\\) millilitres",
        "correct": true,
        "feedback": "Correct. One batch takes \\(248\\) millilitres, so \\(4\\) batches take \\(992\\) millilitres \\((4 × 248)\\)."
      },
      {
        "text": "\\(862\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(862\\) millilitres. That leaves out the carries between columns in the written multiplication. One batch takes \\(248\\) millilitres, so \\(4\\) batches take \\(992\\) millilitres \\((4 × 248)\\).",
        "misconceptionId": "G4-CARRY:r4-C"
      },
      {
        "text": "\\(252\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(252\\) millilitres. That adds the scaling number instead of multiplying by it. One batch takes \\(248\\) millilitres, so \\(4\\) batches take \\(992\\) millilitres \\((4 × 248)\\).",
        "misconceptionId": "G4-OPSWAP:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for scaling an amount up by a whole number of times.",
    "forward": "In Chapter 5 scaling leads to finding parts of an amount.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r4-A",
        "description": "Chose \\(1240\\) millilitres",
        "rootCause": "Wrong Operation Substituted — That scales by the wrong number of times, using \\(5\\) batches.",
        "remediation": "One batch takes \\(248\\) millilitres, so \\(4\\) batches take \\(992\\) millilitres \\((4 × 248)\\)."
      },
      {
        "misconceptionId": "G4-CARRY:r4-C",
        "description": "Chose \\(862\\) millilitres",
        "rootCause": "Carry Missed or Doubled When Adding — That leaves out the carries between columns in the written multiplication.",
        "remediation": "One batch takes \\(248\\) millilitres, so \\(4\\) batches take \\(992\\) millilitres \\((4 × 248)\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:r4-D",
        "description": "Chose \\(252\\) millilitres",
        "rootCause": "Wrong Operation Substituted — That adds the scaling number instead of multiplying by it.",
        "remediation": "One batch takes \\(248\\) millilitres, so \\(4\\) batches take \\(992\\) millilitres \\((4 × 248)\\)."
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
    "question": "A garden has \\(23\\) rows with \\(14\\) marigold plants in each row. How many plants is that? Use partial products.",
    "options": [
      {
        "text": "\\(280\\)",
        "correct": false,
        "feedback": "Chose \\(280\\). That uses only the tens partial product and leaves out the ones partial product. \\(14 × 3 = 42\\) and \\(14 × 20 = 280\\); added, \\(322\\).",
        "misconceptionId": "G4-SPLIT:r6-A"
      },
      {
        "text": "\\(212\\)",
        "correct": false,
        "feedback": "Chose \\(212\\). That multiplies ones by ones and tens by tens and leaves out the cross products. \\(14 × 3 = 42\\) and \\(14 × 20 = 280\\); added, \\(322\\).",
        "misconceptionId": "G4-INCOMPLETE:r6-B"
      },
      {
        "text": "\\(322\\)",
        "correct": true,
        "feedback": "Correct. \\(14 × 3 = 42\\) and \\(14 × 20 = 280\\); added, \\(322\\)."
      },
      {
        "text": "\\(312\\)",
        "correct": false,
        "feedback": "Chose \\(312\\). That gets the last addition of the two partial products wrong. \\(14 × 3 = 42\\) and \\(14 × 20 = 280\\); added, \\(322\\).",
        "misconceptionId": "G4-SPLIT:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying two two-digit numbers by partial products.",
    "forward": "In Chapter 12 two-digit products appear inside longer problems.",
    "misconceptions": [
      {
        "misconceptionId": "G4-SPLIT:r6-A",
        "description": "Chose \\(280\\)",
        "rootCause": "Partial Product Missed or Misplaced — That uses only the tens partial product and leaves out the ones partial product.",
        "remediation": "\\(14 × 3 = 42\\) and \\(14 × 20 = 280\\); added, \\(322\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r6-B",
        "description": "Chose \\(212\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That multiplies ones by ones and tens by tens and leaves out the cross products.",
        "remediation": "\\(14 × 3 = 42\\) and \\(14 × 20 = 280\\); added, \\(322\\)."
      },
      {
        "misconceptionId": "G4-SPLIT:r6-D",
        "description": "Chose \\(312\\)",
        "rootCause": "Partial Product Missed or Misplaced — That gets the last addition of the two partial products wrong.",
        "remediation": "\\(14 × 3 = 42\\) and \\(14 × 20 = 280\\); added, \\(322\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "Find the number that fits in the box: \\(8\\) × □ = \\(56\\).",
    "options": [
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). That takes the known factor away instead of dividing by it. \\(56 ÷ 8 = 7\\), because \\(8 × 7 = 56\\).",
        "misconceptionId": "G4-OPSWAP:r7-A"
      },
      {
        "text": "\\(64\\)",
        "correct": false,
        "feedback": "Chose \\(64\\). That adds the known factor to the product instead of dividing by it. \\(56 ÷ 8 = 7\\), because \\(8 × 7 = 56\\).",
        "misconceptionId": "G4-OPSWAP:r7-B"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). That is a table fact one row off. \\(56 ÷ 8 = 7\\), because \\(8 × 7 = 56\\).",
        "misconceptionId": "G4-TABLES:r7-C"
      },
      {
        "text": "\\(7\\)",
        "correct": true,
        "feedback": "Correct. \\(56 ÷ 8 = 7\\), because \\(8 × 7 = 56\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the missing number in a multiplication sentence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:r7-A",
        "description": "Chose \\(48\\)",
        "rootCause": "Wrong Operation Substituted — That takes the known factor away instead of dividing by it.",
        "remediation": "\\(56 ÷ 8 = 7\\), because \\(8 × 7 = 56\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:r7-B",
        "description": "Chose \\(64\\)",
        "rootCause": "Wrong Operation Substituted — That adds the known factor to the product instead of dividing by it.",
        "remediation": "\\(56 ÷ 8 = 7\\), because \\(8 × 7 = 56\\)."
      },
      {
        "misconceptionId": "G4-TABLES:r7-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That is a table fact one row off.",
        "remediation": "\\(56 ÷ 8 = 7\\), because \\(8 × 7 = 56\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "Zoya finds \\(54 × 6\\) in columns, ones first. Step 1: \\(4\\) times \\(6\\) is \\(24\\), so \\(4\\) is put down and \\(2\\) is carried; Step 2: the carried \\(2\\) is added to the \\(5\\) first to make \\(7\\), and \\(7\\) times \\(6\\) is \\(42\\); Step 3: the parts are put together as \\(424\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. That blames the line where the wrong-looking answer appears, but Step 3 only joins \\(42\\) and \\(4\\) correctly; the first mistake is earlier, in Step 2, where the carry must be added after multiplying: \\(5 × 6 = 30\\) and \\(30 + 2 = 32\\), so \\(54 × 6 = 324\\).",
        "misconceptionId": "G4-STEP:r8-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". That trusts an answer because its last digit \\(4\\) is right and every line has a sum that works on its own. Step 2 is wrong: the carry is added after multiplying, \\(5 × 6 = 30\\) and \\(30 + 2 = 32\\), so \\(54 × 6 = 324\\).",
        "misconceptionId": "G4-PARTIAL:r8-B"
      },
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 2: the carry is added after multiplying, \\(5 × 6 = 30\\) and \\(30 + 2 = 32\\), so \\(54 × 6 = 324\\)."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. That doubts the carry written in the first step, but \\(4 × 6 = 24\\), with \\(4\\) put down and \\(2\\) carried, is correct; the first mistake is later, in Step 2, where the carry must be added after multiplying: \\(5 × 6 = 30\\) and \\(30 + 2 = 32\\), so \\(54 × 6 = 324\\).",
        "misconceptionId": "G4-STEP:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked multiplication.",
    "forward": "In Chapter 12 the column method is used inside problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:r8-A",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — That blames the line where the wrong-looking answer appears, but Step 3 only joins \\(42\\) and \\(4\\) correctly; the first mistake is earlier, in Step 2, where the carry must be added after multiplying: \\(5 × 6 = 30\\) and \\(30 + 2 = 32\\), so \\(54 × 6 = 324\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-PARTIAL:r8-B",
        "description": "Chose There is no mistake",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — That trusts an answer because its last digit \\(4\\) is right and every line has a sum that works on its own.",
        "remediation": "Step 2 is wrong: the carry is added after multiplying, \\(5 × 6 = 30\\) and \\(30 + 2 = 32\\), so \\(54 × 6 = 324\\)."
      },
      {
        "misconceptionId": "G4-STEP:r8-D",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — That doubts the carry written in the first step, but \\(4 × 6 = 24\\), with \\(4\\) put down and \\(2\\) carried, is correct; the first mistake is later, in Step 2, where the carry must be added after multiplying: \\(5 × 6 = 30\\) and \\(30 + 2 = 32\\), so \\(54 × 6 = 324\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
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
        "feedback": "Chose \\(40\\). That is ten times too large or too small. \\(28 ÷ 7 = 4\\), so \\(28\\) is \\(4\\) times \\(7\\).",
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
        "rootCause": "Place Value Confused (Digit Value) — That is ten times too large or too small.",
        "remediation": "\\(28 ÷ 7 = 4\\), so \\(28\\) is \\(4\\) times \\(7\\)."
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
    "question": "A tea stall sells a cup for ₹ \\(25\\). What do \\(16\\) cups cost?",
    "options": [
      {
        "text": "₹ \\(100\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(100\\). That takes a quarter of the hundreds twice over instead of once. \\(16 × 100 = 1600\\), and a quarter of that is \\(400\\).",
        "misconceptionId": "G4-DOUBLE:r10-A"
      },
      {
        "text": "₹ \\(400\\)",
        "correct": true,
        "feedback": "Correct. \\(16 × 100 = 1600\\), and a quarter of that is \\(400\\)."
      },
      {
        "text": "₹ \\(800\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(800\\). That takes half of the hundreds instead of a quarter. \\(16 × 100 = 1600\\), and a quarter of that is \\(400\\).",
        "misconceptionId": "G4-WRONGOP:r10-C"
      },
      {
        "text": "₹ \\(41\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(41\\). That adds \\(25\\) instead of multiplying by it. \\(16 × 100 = 1600\\), and a quarter of that is \\(400\\).",
        "misconceptionId": "G4-OPSWAP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying by \\(25\\) through quarters of a hundred.",
    "forward": "In Chapter 12 quick multiplications like this save time in long problems.",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOUBLE:r10-A",
        "description": "Chose ₹ \\(100\\)",
        "rootCause": "Number Counted Twice or Left Out — That takes a quarter of the hundreds twice over instead of once.",
        "remediation": "\\(16 × 100 = 1600\\), and a quarter of that is \\(400\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:r10-C",
        "description": "Chose ₹ \\(800\\)",
        "rootCause": "Wrong Operation Substituted — That takes half of the hundreds instead of a quarter.",
        "remediation": "\\(16 × 100 = 1600\\), and a quarter of that is \\(400\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:r10-D",
        "description": "Chose ₹ \\(41\\)",
        "rootCause": "Wrong Operation Substituted — That adds \\(25\\) instead of multiplying by it.",
        "remediation": "\\(16 × 100 = 1600\\), and a quarter of that is \\(400\\)."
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
        "feedback": "Chose ₹ \\(130\\). That counts one group too many or too few. \\(520 ÷ 5 = 104\\), because \\(5 × 104 = 520\\).",
        "misconceptionId": "G4-TABLES:r11-A"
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
        "misconceptionId": "G4-TABLES:r11-A",
        "description": "Chose ₹ \\(130\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That counts one group too many or too few.",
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
    "question": "\\(94\\) laddus are packed \\(7\\) to a box. How many full boxes are there, and how many laddus are left over? Answer in the form boxes \\(r\\) laddus.",
    "options": [
      {
        "text": "\\(14\\) \\(r\\) \\(0\\)",
        "correct": false,
        "feedback": "Chose \\(14\\) \\(r\\) \\(0\\). That counts the last, part-filled box as a full box and leaves nothing over. \\(7 × 13 = 91\\) and \\(94 − 91 = 3\\), so \\(94 ÷ 7 = 13\\) \\(r\\) \\(3\\).",
        "misconceptionId": "G4-COUNT:r12-A"
      },
      {
        "text": "\\(13\\) \\(r\\) \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(13\\) \\(r\\) \\(4\\). That takes the ones digit of \\(94\\) as the leftover instead of subtracting the packed laddus from the total. \\(7 × 13 = 91\\) and \\(94 − 91 = 3\\), so \\(94 ÷ 7 = 13\\) \\(r\\) \\(3\\).",
        "misconceptionId": "G4-OPSWAP:r12-B"
      },
      {
        "text": "\\(3\\) \\(r\\) \\(13\\)",
        "correct": false,
        "feedback": "Chose \\(3\\) \\(r\\) \\(13\\). That swaps the quotient and the remainder. \\(7 × 13 = 91\\) and \\(94 − 91 = 3\\), so \\(94 ÷ 7 = 13\\) \\(r\\) \\(3\\).",
        "misconceptionId": "G4-REMAINDER:r12-C"
      },
      {
        "text": "\\(13\\) \\(r\\) \\(3\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 13 = 91\\) and \\(94 − 91 = 3\\), so \\(94 ÷ 7 = 13\\) \\(r\\) \\(3\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a quotient with its remainder.",
    "forward": "In Chapter 5 the leftover is written as a part of one whole instead.",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:r12-A",
        "description": "Chose \\(14\\) \\(r\\) \\(0\\)",
        "rootCause": "Counting Off-By-One — That counts the last, part-filled box as a full box and leaves nothing over.",
        "remediation": "\\(7 × 13 = 91\\) and \\(94 − 91 = 3\\), so \\(94 ÷ 7 = 13\\) \\(r\\) \\(3\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:r12-B",
        "description": "Chose \\(13\\) \\(r\\) \\(4\\)",
        "rootCause": "Wrong Operation Substituted — That takes the ones digit of \\(94\\) as the leftover instead of subtracting the packed laddus from the total.",
        "remediation": "\\(7 × 13 = 91\\) and \\(94 − 91 = 3\\), so \\(94 ÷ 7 = 13\\) \\(r\\) \\(3\\)."
      },
      {
        "misconceptionId": "G4-REMAINDER:r12-C",
        "description": "Chose \\(3\\) \\(r\\) \\(13\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — That swaps the quotient and the remainder.",
        "remediation": "\\(7 × 13 = 91\\) and \\(94 − 91 = 3\\), so \\(94 ÷ 7 = 13\\) \\(r\\) \\(3\\)."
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
