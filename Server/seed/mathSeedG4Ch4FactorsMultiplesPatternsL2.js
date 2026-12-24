// Factors, Multiples and Patterns — Grade 4, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch04-level-2.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch4FactorsMultiplesPatternsL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-4-factors-multiples-patterns";
const CHAPTER_NAME = "Factors, Multiples and Patterns";
const LEVEL = 2;

const CLUSTER_NAMES = {
  "C1": "Odd and even numbers",
  "C2": "Multiples",
  "C3": "Divisibility rules",
  "C4": "Factors and square numbers",
  "C5": "Number sequences",
  "C6": "Patterns and testing statements"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "question": "Every house in the new colony has a four-digit number. Which of these house numbers is even?",
    "options": [
      {
        "text": "\\(4538\\)",
        "correct": true,
        "feedback": "Correct. Only the ones digit matters: \\(4538\\) ends in \\(8\\), and \\(8\\) is even."
      },
      {
        "text": "\\(2457\\)",
        "correct": false,
        "feedback": "Chose \\(2457\\). Called \\(2457\\) even because it contains the even digits \\(2\\) and \\(4\\); only the ones digit decides, and \\(7\\) is odd.",
        "misconceptionId": "G4-PARITY:w1-B"
      },
      {
        "text": "\\(5249\\)",
        "correct": false,
        "feedback": "Chose \\(5249\\). Judged \\(5249\\) by its tens digit \\(4\\), which is even; the ones digit \\(9\\) makes \\(5249\\) odd.",
        "misconceptionId": "G4-PARITY:w1-C"
      },
      {
        "text": "\\(7093\\)",
        "correct": false,
        "feedback": "Chose \\(7093\\). Called \\(7093\\) even because it contains a \\(0\\); only the ones digit decides, and \\(3\\) is odd.",
        "misconceptionId": "G4-PARITY:w1-D"
      }
    ],
    "retryHint": "However long the number, check just its last digit.",
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:w1-B",
        "description": "Chose \\(2457\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Called \\(2457\\) even because it contains the even digits \\(2\\) and \\(4\\); only the ones digit decides, and \\(7\\) is odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:w1-C",
        "description": "Chose \\(5249\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Judged \\(5249\\) by its tens digit \\(4\\), which is even; the ones digit \\(9\\) makes \\(5249\\) odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:w1-D",
        "description": "Chose \\(7093\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Called \\(7093\\) even because it contains a \\(0\\); only the ones digit decides, and \\(3\\) is odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "question": "□ stands for a missing number. □ × \\(6 = 54\\). What is □?",
    "options": [
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Multiplied \\(8 × 6\\) and got \\(48\\), not \\(54\\), so \\(8\\) is one six short. \\(9 × 6 = 54\\).",
        "misconceptionId": "G4-TABLES:w2-A"
      },
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. Divide: \\(54 ÷ 6 = 9\\), and check back that \\(9 × 6 = 54\\)."
      },
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). Subtracted \\(6\\) from \\(54\\) instead of dividing by \\(6\\). \\(54 ÷ 6 = 9\\), so □ is \\(9\\).",
        "misconceptionId": "G4-OPSWAP:w2-C"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Multiplied \\(7 × 6\\) and got \\(42\\), not \\(54\\), so \\(7\\) is two sixes short. \\(9 × 6 = 54\\).",
        "misconceptionId": "G4-TABLES:w2-D"
      }
    ],
    "retryHint": "Ask how many sixes make \\(54\\). Count \\(6\\); \\(12\\); \\(18\\); and keep going.",
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:w2-A",
        "description": "Chose \\(8\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Multiplied \\(8 × 6\\) and got \\(48\\), not \\(54\\), so \\(8\\) is one six short.",
        "remediation": "\\(9 × 6 = 54\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:w2-C",
        "description": "Chose \\(48\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(6\\) from \\(54\\) instead of dividing by \\(6\\).",
        "remediation": "\\(54 ÷ 6 = 9\\), so □ is \\(9\\)."
      },
      {
        "misconceptionId": "G4-TABLES:w2-D",
        "description": "Chose \\(7\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Multiplied \\(7 × 6\\) and got \\(42\\), not \\(54\\), so \\(7\\) is two sixes short.",
        "remediation": "\\(9 × 6 = 54\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "Meena counts back in twenty-fives: \\(350\\); \\(325\\); \\(300\\). What number does she say next?",
    "options": [
      {
        "text": "\\(295\\)",
        "correct": false,
        "feedback": "Chose \\(295\\). Subtracted \\(5\\) instead of \\(25\\) from \\(300\\); a full step back is \\(300 − 25 = 275\\).",
        "misconceptionId": "G4-STEPCOUNT:w3-A"
      },
      {
        "text": "\\(290\\)",
        "correct": false,
        "feedback": "Chose \\(290\\). Subtracted \\(10\\) instead of \\(25\\) from \\(300\\), treating the pattern as counting back in tens.",
        "misconceptionId": "G4-COUNT:w3-B"
      },
      {
        "text": "\\(250\\)",
        "correct": false,
        "feedback": "Chose \\(250\\). Jumped down \\(50\\), taking two steps of \\(25\\) at once; one step back from \\(300\\) is \\(275\\).",
        "misconceptionId": "G4-STEPCOUNT:w3-C"
      },
      {
        "text": "\\(275\\)",
        "correct": true,
        "feedback": "Correct. \\(300 − 25 = 275\\); counting back in twenty-fives, the endings repeat \\(00\\); \\(75\\); \\(50\\); \\(25\\)."
      }
    ],
    "retryHint": "Take \\(25\\) away from \\(300\\): first take \\(20\\), then \\(5\\) more.",
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:w3-A",
        "description": "Chose \\(295\\)",
        "rootCause": "Counting Pattern Step Misapplied — Subtracted \\(5\\) instead of \\(25\\) from \\(300\\); a full step back is \\(300 − 25 = 275\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-COUNT:w3-B",
        "description": "Chose \\(290\\)",
        "rootCause": "Counting Off-By-One — Subtracted \\(10\\) instead of \\(25\\) from \\(300\\), treating the pattern as counting back in tens.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:w3-C",
        "description": "Chose \\(250\\)",
        "rootCause": "Counting Pattern Step Misapplied — Jumped down \\(50\\), taking two steps of \\(25\\) at once; one step back from \\(300\\) is \\(275\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "question": "Each term of \\(3\\); \\(6\\); \\(12\\); \\(24\\) is made from the one before by one rule. What is the next term?",
    "options": [
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). Added \\(3\\), copying the first gap; the gaps \\(3\\); \\(6\\); \\(12\\) are not equal, so the rule is multiply by \\(2\\): \\(24 × 2 = 48\\).",
        "misconceptionId": "G4-RULE:w4-A"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Added \\(6\\), the gap between \\(6\\) and \\(12\\), to \\(24\\); each term is double the one before, so \\(24 × 2 = 48\\).",
        "misconceptionId": "G4-RULE:w4-B"
      },
      {
        "text": "\\(48\\)",
        "correct": true,
        "feedback": "Correct. Each term is double the one before: \\(3 × 2 = 6\\), \\(6 × 2 = 12\\), \\(12 × 2 = 24\\), so the next is \\(24 × 2 = 48\\)."
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Added \\(12\\), the last gap, to \\(24\\); the rule multiplies by \\(2\\), so \\(24 × 2 = 48\\).",
        "misconceptionId": "G4-RULE:w4-D"
      }
    ],
    "retryHint": "Check whether the gaps are equal; if they are not, compare each term with double the term before it.",
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RULE:w4-A",
        "description": "Chose \\(27\\)",
        "rootCause": "Sequence Rule Misread — Added \\(3\\), copying the first gap; the gaps \\(3\\); \\(6\\); \\(12\\) are not equal, so the rule is multiply by \\(2\\): \\(24 × 2 = 48\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G4-RULE:w4-B",
        "description": "Chose \\(30\\)",
        "rootCause": "Sequence Rule Misread — Added \\(6\\), the gap between \\(6\\) and \\(12\\), to \\(24\\); each term is double the one before, so \\(24 × 2 = 48\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G4-RULE:w4-D",
        "description": "Chose \\(36\\)",
        "rootCause": "Sequence Rule Misread — Added \\(12\\), the last gap, to \\(24\\); the rule multiplies by \\(2\\), so \\(24 × 2 = 48\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "question": "Which of these numbers is divisible by both \\(2\\) and \\(5\\)?",
    "options": [
      {
        "text": "\\(370\\)",
        "correct": true,
        "feedback": "Correct. \\(370\\) ends in \\(0\\): an even ones digit passes the test for \\(2\\), and the ending \\(0\\) passes the test for \\(5\\)."
      },
      {
        "text": "\\(257\\)",
        "correct": false,
        "feedback": "Chose \\(257\\). Hunted for the digits \\(2\\) and \\(5\\) inside the number; the tests use the ones digit, and \\(257\\) ends in \\(7\\), failing both. \\(370\\) ends in \\(0\\), passing both.",
        "misconceptionId": "G4-OTHER:w5-B"
      },
      {
        "text": "\\(372\\)",
        "correct": false,
        "feedback": "Chose \\(372\\). Applied only the test for \\(2\\); \\(372\\) is even but does not end in \\(0\\) or \\(5\\), so the test for \\(5\\) fails. \\(370\\) ends in \\(0\\), passing both.",
        "misconceptionId": "G4-DIVTEST:w5-C"
      },
      {
        "text": "\\(365\\)",
        "correct": false,
        "feedback": "Chose \\(365\\). Applied only the test for \\(5\\); \\(365\\) ends in \\(5\\), so it is odd and fails the test for \\(2\\). A number passing both tests must end in \\(0\\), like \\(370\\).",
        "misconceptionId": "G4-DIVTEST:w5-D"
      }
    ],
    "retryHint": "Test each option twice, once with the rule for \\(2\\) and once with the rule for \\(5\\); the answer must pass both.",
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:w5-B",
        "description": "Chose \\(257\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Hunted for the digits \\(2\\) and \\(5\\) inside the number; the tests use the ones digit, and \\(257\\) ends in \\(7\\), failing both.",
        "remediation": "\\(370\\) ends in \\(0\\), passing both."
      },
      {
        "misconceptionId": "G4-DIVTEST:w5-C",
        "description": "Chose \\(372\\)",
        "rootCause": "Divisibility Test Misapplied — Applied only the test for \\(2\\); \\(372\\) is even but does not end in \\(0\\) or \\(5\\), so the test for \\(5\\) fails.",
        "remediation": "\\(370\\) ends in \\(0\\), passing both."
      },
      {
        "misconceptionId": "G4-DIVTEST:w5-D",
        "description": "Chose \\(365\\)",
        "rootCause": "Divisibility Test Misapplied — Applied only the test for \\(5\\); \\(365\\) ends in \\(5\\), so it is odd and fails the test for \\(2\\).",
        "remediation": "A number passing both tests must end in \\(0\\), like \\(370\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "question": "Festival lights are hung by repeating one group again and again from the first light: red; red; yellow; red; red; yellow; red; red; yellow. Which group was repeated?",
    "options": [
      {
        "text": "red; yellow",
        "correct": false,
        "feedback": "Chose red; yellow. Dropped the second red; repeating red; yellow puts yellow at the 2nd light, but the row's 2nd light is red.",
        "misconceptionId": "G4-REPEAT:w6-A"
      },
      {
        "text": "red; red",
        "correct": false,
        "feedback": "Chose red; red. Left out the yellow; repeating red; red makes every light red, but the 3rd light in the row is yellow.",
        "misconceptionId": "G4-REPEAT:w6-B"
      },
      {
        "text": "yellow; red; red",
        "correct": false,
        "feedback": "Chose yellow; red; red. Started the group at the wrong light; this group puts yellow at the 1st light, but the row begins with red.",
        "misconceptionId": "G4-REPEAT:w6-C"
      },
      {
        "text": "red; red; yellow",
        "correct": true,
        "feedback": "Correct. The row says the same three lights three times exactly, with none left over, so the repeated group is red; red; yellow."
      }
    ],
    "retryHint": "Read the lights aloud and mark the place where the row starts to say the same thing again.",
    "backward": "Repeating patterns, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REPEAT:w6-A",
        "description": "Chose red; yellow",
        "rootCause": "Repeating Pattern Position Miscounted — Dropped the second red; repeating red; yellow puts yellow at the 2nd light, but the row's 2nd light is red.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:w6-B",
        "description": "Chose red; red",
        "rootCause": "Repeating Pattern Position Miscounted — Left out the yellow; repeating red; red makes every light red, but the 3rd light in the row is yellow.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:w6-C",
        "description": "Chose yellow; red; red",
        "rootCause": "Repeating Pattern Position Miscounted — Started the group at the wrong light; this group puts yellow at the 1st light, but the row begins with red.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "Nikhil counts seven ₹ \\(50\\) notes, one by one. How much money is that altogether?",
    "options": [
      {
        "text": "₹ \\(300\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(300\\). Counted only six notes — \\(50\\); \\(100\\); …; \\(300\\) — stopping one note short of seven.",
        "misconceptionId": "G4-COUNT:w7-A"
      },
      {
        "text": "₹ \\(350\\)",
        "correct": true,
        "feedback": "Correct. Count in fifties seven times: \\(50\\); \\(100\\); \\(150\\); \\(200\\); \\(250\\); \\(300\\); \\(350\\). So \\(7 × 50 = 350\\)."
      },
      {
        "text": "₹ \\(57\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(57\\). Added \\(7\\) and \\(50\\) instead of counting \\(50\\) seven times; seven fifties make \\(350\\).",
        "misconceptionId": "G4-COUNT:w7-C"
      },
      {
        "text": "₹ \\(750\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(750\\). Wrote the \\(7\\) in front of the \\(50\\) to make \\(750\\) instead of adding seven fifties.",
        "misconceptionId": "G4-OPSWAP:w7-D"
      }
    ],
    "retryHint": "Say the fifties count once for each note: \\(50\\); \\(100\\); \\(150\\); … and stop at the seventh number.",
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:w7-A",
        "description": "Chose ₹ \\(300\\)",
        "rootCause": "Counting Off-By-One — Counted only six notes — \\(50\\); \\(100\\); …; \\(300\\) — stopping one note short of seven.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G4-COUNT:w7-C",
        "description": "Chose ₹ \\(57\\)",
        "rootCause": "Counting Off-By-One — Added \\(7\\) and \\(50\\) instead of counting \\(50\\) seven times; seven fifties make \\(350\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G4-OPSWAP:w7-D",
        "description": "Chose ₹ \\(750\\)",
        "rootCause": "Wrong Operation Substituted — Wrote the \\(7\\) in front of the \\(50\\) to make \\(750\\) instead of adding seven fifties.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "question": "The sequence \\(120\\); \\(145\\); ?; \\(195\\); \\(220\\) has one missing number. What is it?",
    "options": [
      {
        "text": "\\(195\\)",
        "correct": false,
        "feedback": "Chose \\(195\\). Added \\(50\\), two steps at once, to \\(145\\); one step is \\(25\\), so \\(145 + 25 = 170\\).",
        "misconceptionId": "G4-STEPCOUNT:w8-A"
      },
      {
        "text": "\\(165\\)",
        "correct": false,
        "feedback": "Chose \\(165\\). Divided the total jump \\(100\\) by \\(5\\), the number of terms, instead of by the \\(4\\) steps; the step is \\(25\\), so \\(145 + 25 = 170\\).",
        "misconceptionId": "G4-RULE:w8-B"
      },
      {
        "text": "\\(170\\)",
        "correct": true,
        "feedback": "Correct. The step is \\(145 − 120 = 25\\), so the missing number is \\(145 + 25 = 170\\)."
      },
      {
        "text": "\\(120\\)",
        "correct": false,
        "feedback": "Chose \\(120\\). Subtracted the step \\(25\\) from \\(145\\) instead of adding it; the missing number follows \\(145\\), so \\(145 + 25 = 170\\).",
        "misconceptionId": "G4-OPSWAP:w8-D"
      }
    ],
    "retryHint": "Use the gap from \\(120\\) to \\(145\\) as the step, then move one step on from \\(145\\).",
    "backward": "Counting on in equal steps, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:w8-A",
        "description": "Chose \\(195\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added \\(50\\), two steps at once, to \\(145\\); one step is \\(25\\), so \\(145 + 25 = 170\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-RULE:w8-B",
        "description": "Chose \\(165\\)",
        "rootCause": "Sequence Rule Misread — Divided the total jump \\(100\\) by \\(5\\), the number of terms, instead of by the \\(4\\) steps; the step is \\(25\\), so \\(145 + 25 = 170\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G4-OPSWAP:w8-D",
        "description": "Chose \\(120\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the step \\(25\\) from \\(145\\) instead of adding it; the missing number follows \\(145\\), so \\(145 + 25 = 170\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "question": "The sleeper coaches of the express train show these three-digit numbers. Which coach number is odd?",
    "options": [
      {
        "text": "\\(346\\)",
        "correct": false,
        "feedback": "Chose \\(346\\). Added the digits \\(3 + 4 + 6 = 13\\) and called \\(346\\) odd because \\(13\\) is odd; the ones digit \\(6\\) makes \\(346\\) even.",
        "misconceptionId": "G4-PARITY:d1-A"
      },
      {
        "text": "\\(835\\)",
        "correct": true,
        "feedback": "Correct. Only the ones digit matters: \\(835\\) ends in \\(5\\), and \\(5\\) is odd."
      },
      {
        "text": "\\(760\\)",
        "correct": false,
        "feedback": "Chose \\(760\\). Treated the ones digit \\(0\\) as odd; \\(0\\) is an even digit, so \\(760\\) is even.",
        "misconceptionId": "G4-PARITY:d1-C"
      },
      {
        "text": "\\(572\\)",
        "correct": false,
        "feedback": "Chose \\(572\\). Judged \\(572\\) by its hundreds digit \\(5\\), which is odd; the ones digit \\(2\\) makes \\(572\\) even.",
        "misconceptionId": "G4-PARITY:d1-D"
      }
    ],
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:d1-A",
        "description": "Chose \\(346\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Added the digits \\(3 + 4 + 6 = 13\\) and called \\(346\\) odd because \\(13\\) is odd; the ones digit \\(6\\) makes \\(346\\) even.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:d1-C",
        "description": "Chose \\(760\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Treated the ones digit \\(0\\) as odd; \\(0\\) is an even digit, so \\(760\\) is even.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:d1-D",
        "description": "Chose \\(572\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Judged \\(572\\) by its hundreds digit \\(5\\), which is odd; the ones digit \\(2\\) makes \\(572\\) even.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "question": "Which of these is NOT a factor of \\(36\\)?",
    "options": [
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Counted \\(9\\); \\(18\\); \\(27\\) and stopped before reaching \\(36\\), but \\(9 × 4 = 36\\), so \\(9\\) is a factor. \\(8\\) is the non-factor.",
        "misconceptionId": "G4-FACTORS:d2-A"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Judged \\(12\\) too big to be a factor of \\(36\\), but \\(12 × 3 = 36\\), so \\(12\\) is a factor. \\(8\\) does not divide \\(36\\).",
        "misconceptionId": "G4-FACTORS:d2-B"
      },
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. \\(8 × 4 = 32\\) and \\(8 × 5 = 40\\), so the eights count skips \\(36\\) and \\(8\\) is not a factor."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Took \\(6 × 6 = 36\\) as only a square fact, but it also makes \\(6\\) a factor of \\(36\\). \\(8\\) does not divide \\(36\\).",
        "misconceptionId": "G4-SQUARE:d2-D"
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FACTORS:d2-A",
        "description": "Chose \\(9\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Counted \\(9\\); \\(18\\); \\(27\\) and stopped before reaching \\(36\\), but \\(9 × 4 = 36\\), so \\(9\\) is a factor.",
        "remediation": "\\(8\\) is the non-factor."
      },
      {
        "misconceptionId": "G4-FACTORS:d2-B",
        "description": "Chose \\(12\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Judged \\(12\\) too big to be a factor of \\(36\\), but \\(12 × 3 = 36\\), so \\(12\\) is a factor.",
        "remediation": "\\(8\\) does not divide \\(36\\)."
      },
      {
        "misconceptionId": "G4-SQUARE:d2-D",
        "description": "Chose \\(6\\)",
        "rootCause": "Square Number Confused — Took \\(6 × 6 = 36\\) as only a square fact, but it also makes \\(6\\) a factor of \\(36\\).",
        "remediation": "\\(8\\) does not divide \\(36\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "Which of these numbers is a multiple of \\(25\\)?",
    "options": [
      {
        "text": "\\(475\\)",
        "correct": true,
        "feedback": "Correct. Counting in twenty-fives past \\(400\\) gives \\(425\\); \\(450\\); \\(475\\), so \\(475\\) is in the count."
      },
      {
        "text": "\\(440\\)",
        "correct": false,
        "feedback": "Chose \\(440\\). Picked a number ending in \\(0\\), but the twenty-fives count only ends in \\(00\\); \\(25\\); \\(50\\); \\(75\\); it goes \\(425\\); \\(450\\), skipping \\(440\\).",
        "misconceptionId": "G4-DIVTEST:d3-B"
      },
      {
        "text": "\\(465\\)",
        "correct": false,
        "feedback": "Chose \\(465\\). Treated ending in \\(5\\) as enough, the way multiples of \\(5\\) work, but the twenty-fives count goes \\(450\\); \\(475\\), skipping \\(465\\).",
        "misconceptionId": "G4-DIVTEST:d3-C"
      },
      {
        "text": "\\(258\\)",
        "correct": false,
        "feedback": "Chose \\(258\\). Saw the digits \\(2\\) and \\(5\\) at the front and judged it a multiple of \\(25\\), but \\(258\\) lies between \\(250\\) and \\(275\\).",
        "misconceptionId": "G4-MULTIPLES:d3-D"
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIVTEST:d3-B",
        "description": "Chose \\(440\\)",
        "rootCause": "Divisibility Test Misapplied — Picked a number ending in \\(0\\), but the twenty-fives count only ends in \\(00\\); \\(25\\); \\(50\\); \\(75\\); it goes \\(425\\); \\(450\\), skipping \\(440\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G4-DIVTEST:d3-C",
        "description": "Chose \\(465\\)",
        "rootCause": "Divisibility Test Misapplied — Treated ending in \\(5\\) as enough, the way multiples of \\(5\\) work, but the twenty-fives count goes \\(450\\); \\(475\\), skipping \\(465\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G4-MULTIPLES:d3-D",
        "description": "Chose \\(258\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Saw the digits \\(2\\) and \\(5\\) at the front and judged it a multiple of \\(25\\), but \\(258\\) lies between \\(250\\) and \\(275\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "question": "What comes next in the sequence \\(128\\); \\(64\\); \\(32\\); \\(16\\)?",
    "options": [
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\). Subtracted \\(16\\), the last gap, from \\(16\\); the rule divides by \\(2\\), so \\(16 ÷ 2 = 8\\).",
        "misconceptionId": "G4-RULE:d4-A"
      },
      {
        "text": "\\(32\\)",
        "correct": false,
        "feedback": "Chose \\(32\\). Multiplied \\(16\\) by \\(2\\), running the rule backwards; the terms are falling, so \\(16 ÷ 2 = 8\\).",
        "misconceptionId": "G4-TABLES:d4-B"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Divided by \\(2\\) twice: \\(16 ÷ 2 ÷ 2 = 4\\); one new term needs one halving, \\(16 ÷ 2 = 8\\).",
        "misconceptionId": "G4-DOUBLE:d4-C"
      },
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. Each term is half the one before: \\(128 ÷ 2 = 64\\), \\(64 ÷ 2 = 32\\), \\(32 ÷ 2 = 16\\), so the next is \\(16 ÷ 2 = 8\\)."
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RULE:d4-A",
        "description": "Chose \\(0\\)",
        "rootCause": "Sequence Rule Misread — Subtracted \\(16\\), the last gap, from \\(16\\); the rule divides by \\(2\\), so \\(16 ÷ 2 = 8\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G4-TABLES:d4-B",
        "description": "Chose \\(32\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Multiplied \\(16\\) by \\(2\\), running the rule backwards; the terms are falling, so \\(16 ÷ 2 = 8\\).",
        "remediation": "Say the table fact slowly or count up in the table, then check it with the inverse."
      },
      {
        "misconceptionId": "G4-DOUBLE:d4-C",
        "description": "Chose \\(4\\)",
        "rootCause": "Number Counted Twice or Left Out — Divided by \\(2\\) twice: \\(16 ÷ 2 ÷ 2 = 4\\); one new term needs one halving, \\(16 ÷ 2 = 8\\).",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "question": "Which of these numbers is divisible by \\(10\\) but not by \\(100\\)?",
    "options": [
      {
        "text": "\\(4007\\)",
        "correct": false,
        "feedback": "Chose \\(4007\\). Counted the zeros in the middle as passing the test for \\(10\\); the ones digit must be \\(0\\), and \\(4007\\) ends in \\(7\\). \\(4070\\) ends in \\(0\\) and its last two digits are \\(70\\).",
        "misconceptionId": "G4-DIVTEST:d5-A"
      },
      {
        "text": "\\(4070\\)",
        "correct": true,
        "feedback": "Correct. \\(4070\\) ends in \\(0\\), so it is divisible by \\(10\\); its last two digits are \\(70\\), not \\(00\\), so it is not divisible by \\(100\\)."
      },
      {
        "text": "\\(4075\\)",
        "correct": false,
        "feedback": "Chose \\(4075\\). Used the test for \\(5\\); the ending \\(5\\) gives a multiple of \\(5\\), but a multiple of \\(10\\) must end in \\(0\\). \\(4070\\) ends in \\(0\\) and its \\(70\\) keeps it off \\(100\\).",
        "misconceptionId": "G4-DIVTEST:d5-C"
      },
      {
        "text": "\\(4700\\)",
        "correct": false,
        "feedback": "Chose \\(4700\\). Tested only divisibility by \\(10\\); \\(4700\\) ends in \\(00\\), so it is divisible by \\(100\\) as well, which the question rules out. \\(4070\\) ends in \\(70\\), so it passes only \\(10\\).",
        "misconceptionId": "G4-DIVTEST:d5-D"
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIVTEST:d5-A",
        "description": "Chose \\(4007\\)",
        "rootCause": "Divisibility Test Misapplied — Counted the zeros in the middle as passing the test for \\(10\\); the ones digit must be \\(0\\), and \\(4007\\) ends in \\(7\\).",
        "remediation": "\\(4070\\) ends in \\(0\\) and its last two digits are \\(70\\)."
      },
      {
        "misconceptionId": "G4-DIVTEST:d5-C",
        "description": "Chose \\(4075\\)",
        "rootCause": "Divisibility Test Misapplied — Used the test for \\(5\\); the ending \\(5\\) gives a multiple of \\(5\\), but a multiple of \\(10\\) must end in \\(0\\).",
        "remediation": "\\(4070\\) ends in \\(0\\) and its \\(70\\) keeps it off \\(100\\)."
      },
      {
        "misconceptionId": "G4-DIVTEST:d5-D",
        "description": "Chose \\(4700\\)",
        "rootCause": "Divisibility Test Misapplied — Tested only divisibility by \\(10\\); \\(4700\\) ends in \\(00\\), so it is divisible by \\(100\\) as well, which the question rules out.",
        "remediation": "\\(4070\\) ends in \\(70\\), so it passes only \\(10\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "question": "Children sit in a row repeating boy; girl; girl; girl, always starting with a boy. At which of these seats is there a boy?",
    "options": [
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). Counted five seats from boy to boy, \\(1\\); \\(6\\); \\(11\\), treating the boy's own seat as one of the gaps; boys sit at \\(1\\); \\(5\\); \\(9\\).",
        "misconceptionId": "G4-RULE:d6-A"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Counted one seat past the boy at seat \\(9\\); seat \\(10\\) holds the first girl of that group.",
        "misconceptionId": "G4-COUNT:d6-B"
      },
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. Boys take every 4th seat starting at seat \\(1\\): seats \\(1\\); \\(5\\); \\(9\\); \\(13\\). So seat \\(9\\) has a boy."
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Put the boys at the multiples of \\(4\\), but the first boy sits at seat \\(1\\), so boys sit at \\(1\\); \\(5\\); \\(9\\).",
        "misconceptionId": "G4-MULTIPLES:d6-D"
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RULE:d6-A",
        "description": "Chose \\(11\\)",
        "rootCause": "Sequence Rule Misread — Counted five seats from boy to boy, \\(1\\); \\(6\\); \\(11\\), treating the boy's own seat as one of the gaps; boys sit at \\(1\\); \\(5\\); \\(9\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G4-COUNT:d6-B",
        "description": "Chose \\(10\\)",
        "rootCause": "Counting Off-By-One — Counted one seat past the boy at seat \\(9\\); seat \\(10\\) holds the first girl of that group.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G4-MULTIPLES:d6-D",
        "description": "Chose \\(12\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Put the boys at the multiples of \\(4\\), but the first boy sits at seat \\(1\\), so boys sit at \\(1\\); \\(5\\); \\(9\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "question": "Asha adds \\(263\\) and \\(148\\). Without adding, is her answer odd or even, and why?",
    "options": [
      {
        "text": "Odd, because an odd number plus an even number gives an odd answer.",
        "correct": true,
        "feedback": "Correct. \\(263\\) ends in \\(3\\), so it is odd; \\(148\\) ends in \\(8\\), so it is even; odd + even is odd — \\(263 + 148 = 411\\)."
      },
      {
        "text": "Odd, because \\(263\\) and \\(148\\) are both odd.",
        "correct": false,
        "feedback": "Chose \"odd, both odd\". Judged \\(148\\) by its hundreds digit \\(1\\) and treated odd + odd as odd; \\(148\\) ends in \\(8\\), so it is even, and odd + even gives the odd answer \\(411\\).",
        "misconceptionId": "G4-PARITY:d7-B"
      },
      {
        "text": "Even, because an odd number plus an even number gives an even answer.",
        "correct": false,
        "feedback": "Chose \"even, from odd + even\". Applied the rule odd + even is even; one is always left without a pair, so odd + even is odd — \\(263 + 148 = 411\\).",
        "misconceptionId": "G4-PARITY:d7-C"
      },
      {
        "text": "Even, because \\(263\\) and \\(148\\) are both even.",
        "correct": false,
        "feedback": "Chose \"even, both even\". Judged \\(263\\) by its hundreds digit \\(2\\); the ones digit \\(3\\) makes \\(263\\) odd, and odd + even is odd.",
        "misconceptionId": "G4-PARITY:d7-D"
      }
    ],
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:d7-B",
        "description": "Chose Odd, because \\(263\\) and \\(148\\) are both odd.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Both odd\".",
        "remediation": "Judged \\(148\\) by its hundreds digit \\(1\\) and treated odd + odd as odd; \\(148\\) ends in \\(8\\), so it is even, and odd + even gives the odd answer \\(411\\)."
      },
      {
        "misconceptionId": "G4-PARITY:d7-C",
        "description": "Chose Even, because an odd number plus an even number gives an even answer.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — From odd + even\".",
        "remediation": "Applied the rule odd + even is even; one is always left without a pair, so odd + even is odd — \\(263 + 148 = 411\\)."
      },
      {
        "misconceptionId": "G4-PARITY:d7-D",
        "description": "Chose Even, because \\(263\\) and \\(148\\) are both even.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Both even\".",
        "remediation": "Judged \\(263\\) by its hundreds digit \\(2\\); the ones digit \\(3\\) makes \\(263\\) odd, and odd + even is odd."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "question": "Which list shows ALL the factors of \\(20\\)?",
    "options": [
      {
        "text": "\\(1\\); \\(2\\); \\(4\\); \\(5\\); \\(10\\); \\(15\\); \\(20\\)",
        "correct": false,
        "feedback": "Chose \\(1\\); \\(2\\); \\(4\\); \\(5\\); \\(10\\); \\(15\\); \\(20\\). Added \\(15\\), which is not a factor, because \\(20 ÷ 15\\) leaves remainder \\(5\\). Leave \\(15\\) out: \\(1\\); \\(2\\); \\(4\\); \\(5\\); \\(10\\); \\(20\\).",
        "misconceptionId": "G4-REMAINDER:d8-A"
      },
      {
        "text": "\\(1\\); \\(2\\); \\(5\\); \\(10\\); \\(20\\)",
        "correct": false,
        "feedback": "Chose \\(1\\); \\(2\\); \\(5\\); \\(10\\); \\(20\\). Missed the factor \\(4\\), the partner of \\(5\\), because \\(4 × 5 = 20\\). The full list is \\(1\\); \\(2\\); \\(4\\); \\(5\\); \\(10\\); \\(20\\).",
        "misconceptionId": "G4-FACTORS:d8-B"
      },
      {
        "text": "\\(2\\); \\(4\\); \\(5\\); \\(10\\)",
        "correct": false,
        "feedback": "Chose \\(2\\); \\(4\\); \\(5\\); \\(10\\). Dropped \\(1\\) and \\(20\\), but \\(1 × 20 = 20\\), so both are factors. The full list is \\(1\\); \\(2\\); \\(4\\); \\(5\\); \\(10\\); \\(20\\).",
        "misconceptionId": "G4-FACTORS:d8-C"
      },
      {
        "text": "\\(1\\); \\(2\\); \\(4\\); \\(5\\); \\(10\\); \\(20\\)",
        "correct": true,
        "feedback": "Correct. Pair them up: \\(1 × 20\\); \\(2 × 10\\); \\(4 × 5\\). That gives \\(1\\); \\(2\\); \\(4\\); \\(5\\); \\(10\\); \\(20\\)."
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "In Chapter 5 factors are used for equivalent fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G4-REMAINDER:d8-A",
        "description": "Chose \\(1\\); \\(2\\); \\(4\\); \\(5\\); \\(10\\); \\(15\\); \\(20\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Added \\(15\\), which is not a factor, because \\(20 ÷ 15\\) leaves remainder \\(5\\).",
        "remediation": "Leave \\(15\\) out: \\(1\\); \\(2\\); \\(4\\); \\(5\\); \\(10\\); \\(20\\)."
      },
      {
        "misconceptionId": "G4-FACTORS:d8-B",
        "description": "Chose \\(1\\); \\(2\\); \\(5\\); \\(10\\); \\(20\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Missed the factor \\(4\\), the partner of \\(5\\), because \\(4 × 5 = 20\\).",
        "remediation": "The full list is \\(1\\); \\(2\\); \\(4\\); \\(5\\); \\(10\\); \\(20\\)."
      },
      {
        "misconceptionId": "G4-FACTORS:d8-C",
        "description": "Chose \\(2\\); \\(4\\); \\(5\\); \\(10\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Dropped \\(1\\) and \\(20\\), but \\(1 × 20 = 20\\), so both are factors.",
        "remediation": "The full list is \\(1\\); \\(2\\); \\(4\\); \\(5\\); \\(10\\); \\(20\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "\\(64\\) is a multiple of which of these numbers?",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Matched the first digit of \\(64\\) to \\(6\\), but counting in sixes goes \\(60\\); \\(66\\), skipping \\(64\\).",
        "misconceptionId": "G4-MULTIPLES:d9-A"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Counted in sevens to \\(63\\) and treated \\(64\\) as part of that count, but \\(63 + 7 = 70\\).",
        "misconceptionId": "G4-COUNT:d9-B"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Counted in nines to \\(63\\) and took \\(64\\) as the next number said, but \\(63 + 9 = 72\\).",
        "misconceptionId": "G4-COUNT:d9-C"
      },
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. \\(64 = 8 × 8\\), so counting in eights — \\(8\\); \\(16\\); \\(24\\); \\(32\\); \\(40\\); \\(48\\); \\(56\\); \\(64\\) — says it."
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MULTIPLES:d9-A",
        "description": "Chose \\(6\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Matched the first digit of \\(64\\) to \\(6\\), but counting in sixes goes \\(60\\); \\(66\\), skipping \\(64\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G4-COUNT:d9-B",
        "description": "Chose \\(7\\)",
        "rootCause": "Counting Off-By-One — Counted in sevens to \\(63\\) and treated \\(64\\) as part of that count, but \\(63 + 7 = 70\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G4-COUNT:d9-C",
        "description": "Chose \\(9\\)",
        "rootCause": "Counting Off-By-One — Counted in nines to \\(63\\) and took \\(64\\) as the next number said, but \\(63 + 9 = 72\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "question": "A falling sequence is \\(475\\); \\(450\\); ?; \\(400\\); \\(375\\). Which number is missing?",
    "options": [
      {
        "text": "\\(430\\)",
        "correct": false,
        "feedback": "Chose \\(430\\). Divided the total fall \\(100\\) by \\(5\\), the number of terms, instead of by the \\(4\\) steps; the step is \\(25\\), so \\(450 − 25 = 425\\).",
        "misconceptionId": "G4-STEPCOUNT:d10-A"
      },
      {
        "text": "\\(425\\)",
        "correct": true,
        "feedback": "Correct. The step is \\(475 − 450 = 25\\) down, so the missing number is \\(450 − 25 = 425\\)."
      },
      {
        "text": "\\(475\\)",
        "correct": false,
        "feedback": "Chose \\(475\\). Added \\(25\\) to \\(450\\), climbing instead of falling; the sequence falls by \\(25\\), so \\(450 − 25 = 425\\).",
        "misconceptionId": "G4-WRONGOP:d10-C"
      },
      {
        "text": "\\(400\\)",
        "correct": false,
        "feedback": "Chose \\(400\\). Subtracted \\(50\\), two steps at once, from \\(450\\); one step is \\(25\\), so \\(450 − 25 = 425\\).",
        "misconceptionId": "G4-STEPCOUNT:d10-D"
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:d10-A",
        "description": "Chose \\(430\\)",
        "rootCause": "Counting Pattern Step Misapplied — Divided the total fall \\(100\\) by \\(5\\), the number of terms, instead of by the \\(4\\) steps; the step is \\(25\\), so \\(450 − 25 = 425\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-WRONGOP:d10-C",
        "description": "Chose \\(475\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(25\\) to \\(450\\), climbing instead of falling; the sequence falls by \\(25\\), so \\(450 − 25 = 425\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d10-D",
        "description": "Chose \\(400\\)",
        "rootCause": "Counting Pattern Step Misapplied — Subtracted \\(50\\), two steps at once, from \\(450\\); one step is \\(25\\), so \\(450 − 25 = 425\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "question": "Lakshmi tests whether a number is divisible by \\(100\\). Which part of the number decides the test?",
    "options": [
      {
        "text": "the last two digits",
        "correct": true,
        "feedback": "Correct. A multiple of \\(100\\) ends in \\(00\\), so check the last two digits: \\(4300\\) ends in \\(00\\) and \\(4300 = 43 × 100\\)."
      },
      {
        "text": "only the ones digit",
        "correct": false,
        "feedback": "Chose only the ones digit. Applied the test for \\(10\\); a final \\(0\\) is enough for \\(10\\), but \\(100\\) also needs the tens digit to be \\(0\\), so the last two digits must be \\(00\\).",
        "misconceptionId": "G4-DIVTEST:d11-B"
      },
      {
        "text": "the first two digits",
        "correct": false,
        "feedback": "Chose the first two digits. Checked the start of the number; \\(1200\\) and \\(9900\\) both end in \\(00\\) and are divisible by \\(100\\), whatever they start with. The last two digits decide.",
        "misconceptionId": "G4-DIVTEST:d11-C"
      },
      {
        "text": "the number of zeros anywhere in it",
        "correct": false,
        "feedback": "Chose the number of zeros anywhere in it. Counted zeros in every place; \\(2040\\) has two zeros yet ends in \\(40\\), so it is not a multiple of \\(100\\). Only the last two digits decide.",
        "misconceptionId": "G4-MULTIPLES:d11-D"
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIVTEST:d11-B",
        "description": "Chose only the ones digit",
        "rootCause": "Divisibility Test Misapplied — Applied the test for \\(10\\); a final \\(0\\) is enough for \\(10\\), but \\(100\\) also needs the tens digit to be \\(0\\), so the last two digits must be \\(00\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G4-DIVTEST:d11-C",
        "description": "Chose the first two digits",
        "rootCause": "Divisibility Test Misapplied — Checked the start of the number; \\(1200\\) and \\(9900\\) both end in \\(00\\) and are divisible by \\(100\\), whatever they start with.",
        "remediation": "The last two digits decide."
      },
      {
        "misconceptionId": "G4-MULTIPLES:d11-D",
        "description": "Chose the number of zeros anywhere in it",
        "rootCause": "Multiple Missed When Counting in a Table — Counted zeros in every place; \\(2040\\) has two zeros yet ends in \\(40\\), so it is not a multiple of \\(100\\).",
        "remediation": "Only the last two digits decide."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "question": "Festival lights repeat star; moon; moon. In the first \\(18\\) lights, how many moons are there?",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Counted the stars, one in each of the \\(6\\) groups, but the question asks how many moons.",
        "misconceptionId": "G4-WRONGQ:d12-A"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Divided \\(18\\) by the \\(2\\) moons in one group; divide by the group length \\(3\\) first, then multiply by \\(2\\).",
        "misconceptionId": "G4-REPEAT:d12-B"
      },
      {
        "text": "\\(12\\)",
        "correct": true,
        "feedback": "Correct. \\(18 ÷ 3 = 6\\) full groups, and each group star; moon; moon has \\(2\\) moons: \\(6 × 2 = 12\\)."
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Multiplied \\(18 × 2\\) without first finding the \\(6\\) groups; only \\(6\\) groups of \\(2\\) moons hang in the row.",
        "misconceptionId": "G4-REPEAT:d12-D"
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d12-A",
        "description": "Chose \\(6\\)",
        "rootCause": "Wrong Value Reported — Counted the stars, one in each of the \\(6\\) groups, but the question asks how many moons.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-REPEAT:d12-B",
        "description": "Chose \\(9\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Divided \\(18\\) by the \\(2\\) moons in one group; divide by the group length \\(3\\) first, then multiply by \\(2\\).",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:d12-D",
        "description": "Chose \\(36\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Multiplied \\(18 × 2\\) without first finding the \\(6\\) groups; only \\(6\\) groups of \\(2\\) moons hang in the row.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "question": "Meena writes four subtractions but does not work them out. Which difference is even?",
    "options": [
      {
        "text": "\\(731 − 415\\)",
        "correct": true,
        "feedback": "Correct. \\(731\\) and \\(415\\) both end in odd digits, and odd − odd is even: \\(731 − 415 = 316\\)."
      },
      {
        "text": "\\(456 − 123\\)",
        "correct": false,
        "feedback": "Chose \\(456 − 123\\). Assumed taking an odd number from an even number leaves an even answer; the ones digits give even − odd, which is odd — \\(456 − 123 = 333\\).",
        "misconceptionId": "G4-PARITY:d13-B"
      },
      {
        "text": "\\(845 − 162\\)",
        "correct": false,
        "feedback": "Chose \\(845 − 162\\). Assumed taking an even number from an odd number leaves an even answer; odd − even is odd — \\(845 − 162 = 683\\).",
        "misconceptionId": "G4-PARITY:d13-C"
      },
      {
        "text": "\\(447 − 212\\)",
        "correct": false,
        "feedback": "Chose \\(447 − 212\\). Judged parity from the hundreds digits \\(4\\) and \\(2\\); the ones digits give \\(7 − 2\\), odd − even, which is odd — \\(447 − 212 = 235\\).",
        "misconceptionId": "G4-PARITY:d13-D"
      }
    ],
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:d13-B",
        "description": "Chose \\(456 − 123\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Assumed taking an odd number from an even number leaves an even answer; the ones digits give even − odd, which is odd — \\(456 − 123 = 333\\).",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:d13-C",
        "description": "Chose \\(845 − 162\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Assumed taking an even number from an odd number leaves an even answer; odd − even is odd — \\(845 − 162 = 683\\).",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:d13-D",
        "description": "Chose \\(447 − 212\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Judged parity from the hundreds digits \\(4\\) and \\(2\\); the ones digits give \\(7 − 2\\), odd − even, which is odd — \\(447 − 212 = 235\\).",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "question": "Which square number is between \\(40\\) and \\(60\\)?",
    "options": [
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). Multiplied \\(9 × 5\\), a times-table fact, but the two factors are not equal, so \\(45\\) is not square. \\(49 = 7 × 7\\).",
        "misconceptionId": "G4-SQUARE:d14-A"
      },
      {
        "text": "\\(56\\)",
        "correct": false,
        "feedback": "Chose \\(56\\). Multiplied \\(7 × 8\\), two different factors, so \\(56\\) is not a square. \\(49 = 7 × 7\\) is.",
        "misconceptionId": "G4-SQUARE:d14-B"
      },
      {
        "text": "\\(49\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 7 = 49\\), and \\(49\\) lies between \\(40\\) and \\(60\\)."
      },
      {
        "text": "\\(50\\)",
        "correct": false,
        "feedback": "Chose \\(50\\). Added \\(25 + 25\\), but doubling a square does not make a square, and no number times itself gives \\(50\\). \\(49 = 7 × 7\\).",
        "misconceptionId": "G4-SQUARE:d14-D"
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SQUARE:d14-A",
        "description": "Chose \\(45\\)",
        "rootCause": "Square Number Confused — Multiplied \\(9 × 5\\), a times-table fact, but the two factors are not equal, so \\(45\\) is not square.",
        "remediation": "\\(49 = 7 × 7\\)."
      },
      {
        "misconceptionId": "G4-SQUARE:d14-B",
        "description": "Chose \\(56\\)",
        "rootCause": "Square Number Confused — Multiplied \\(7 × 8\\), two different factors, so \\(56\\) is not a square.",
        "remediation": "\\(49 = 7 × 7\\) is."
      },
      {
        "misconceptionId": "G4-SQUARE:d14-D",
        "description": "Chose \\(50\\)",
        "rootCause": "Square Number Confused — Added \\(25 + 25\\), but doubling a square does not make a square, and no number times itself gives \\(50\\).",
        "remediation": "\\(49 = 7 × 7\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "Look at the first ten multiples of \\(7\\). Which of these numbers is one of them?",
    "options": [
      {
        "text": "\\(54\\)",
        "correct": false,
        "feedback": "Chose \\(54\\). Counted in sixes — \\(6\\); \\(12\\); …; \\(54\\) — instead of sevens; \\(54\\) is not in the sevens count.",
        "misconceptionId": "G4-MULTIPLES:d15-A"
      },
      {
        "text": "\\(84\\)",
        "correct": false,
        "feedback": "Chose \\(84\\). Continued the sevens count past the tenth multiple; the first ten stop at \\(70\\), and \\(84 = 7 × 12\\).",
        "misconceptionId": "G4-MULTIPLES:d15-B"
      },
      {
        "text": "\\(57\\)",
        "correct": false,
        "feedback": "Chose \\(57\\). Treated ending in \\(7\\) as enough, but the sevens count goes \\(56\\); \\(63\\), skipping \\(57\\).",
        "misconceptionId": "G4-DIVTEST:d15-C"
      },
      {
        "text": "\\(63\\)",
        "correct": true,
        "feedback": "Correct. \\(63 = 7 × 9\\), the ninth multiple of \\(7\\), so it is among the first ten."
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MULTIPLES:d15-A",
        "description": "Chose \\(54\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Counted in sixes — \\(6\\); \\(12\\); …; \\(54\\) — instead of sevens; \\(54\\) is not in the sevens count.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G4-MULTIPLES:d15-B",
        "description": "Chose \\(84\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Continued the sevens count past the tenth multiple; the first ten stop at \\(70\\), and \\(84 = 7 × 12\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G4-DIVTEST:d15-C",
        "description": "Chose \\(57\\)",
        "rootCause": "Divisibility Test Misapplied — Treated ending in \\(7\\) as enough, but the sevens count goes \\(56\\); \\(63\\), skipping \\(57\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "question": "A sequence starts \\(5\\); \\(10\\); \\(20\\); \\(40\\). Which rule does it follow?",
    "options": [
      {
        "text": "Add \\(5\\) each time",
        "correct": false,
        "feedback": "Chose Add \\(5\\) each time. Added \\(5\\) to \\(5\\) and matched \\(10\\), but \\(10 + 5 = 15\\), not \\(20\\) — the rule breaks at the second step.",
        "misconceptionId": "G4-RULE:d16-A"
      },
      {
        "text": "Multiply by \\(2\\) each time",
        "correct": true,
        "feedback": "Correct. \\(5 × 2 = 10\\), \\(10 × 2 = 20\\), \\(20 × 2 = 40\\) — multiply by \\(2\\) fits all three steps."
      },
      {
        "text": "Add \\(10\\) each time",
        "correct": false,
        "feedback": "Chose Add \\(10\\) each time. Added \\(10\\) to \\(10\\) and matched \\(20\\), but \\(5 + 10 = 15\\), not \\(10\\) — the rule breaks at the first step.",
        "misconceptionId": "G4-RULE:d16-C"
      },
      {
        "text": "Add \\(20\\) each time",
        "correct": false,
        "feedback": "Chose Add \\(20\\) each time. Added \\(20\\) to \\(20\\) and matched \\(40\\), but \\(5 + 20 = 25\\), not \\(10\\) — the rule breaks at the first step.",
        "misconceptionId": "G4-RULE:d16-D"
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RULE:d16-A",
        "description": "Chose Add \\(5\\) each time",
        "rootCause": "Sequence Rule Misread — Added \\(5\\) to \\(5\\) and matched \\(10\\), but \\(10 + 5 = 15\\), not \\(20\\) — the rule breaks at the second step.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G4-RULE:d16-C",
        "description": "Chose Add \\(10\\) each time",
        "rootCause": "Sequence Rule Misread — Added \\(10\\) to \\(10\\) and matched \\(20\\), but \\(5 + 10 = 15\\), not \\(10\\) — the rule breaks at the first step.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G4-RULE:d16-D",
        "description": "Chose Add \\(20\\) each time",
        "rootCause": "Sequence Rule Misread — Added \\(20\\) to \\(20\\) and matched \\(40\\), but \\(5 + 20 = 25\\), not \\(10\\) — the rule breaks at the first step.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "question": "Which of these statements is true?",
    "options": [
      {
        "text": "Every number divisible by \\(5\\) is also divisible by \\(10\\).",
        "correct": false,
        "feedback": "Chose \"Every number divisible by \\(5\\) is also divisible by \\(10\\)\". Reversed the true rule; \\(15\\) is divisible by \\(5\\) but ends in \\(5\\), not \\(0\\), so it is not divisible by \\(10\\). The true statement runs from \\(10\\) to \\(5\\).",
        "misconceptionId": "G4-DIVTEST:d17-A"
      },
      {
        "text": "Every number divisible by \\(10\\) is also divisible by \\(5\\).",
        "correct": true,
        "feedback": "Correct. A multiple of \\(10\\) ends in \\(0\\), and any number ending in \\(0\\) passes the test for \\(5\\): \\(70 = 14 × 5\\)."
      },
      {
        "text": "Every even number is divisible by \\(10\\).",
        "correct": false,
        "feedback": "Chose \"Every even number is divisible by \\(10\\)\". Stretched the test for \\(2\\) to cover \\(10\\); \\(14\\) is even yet ends in \\(4\\), not \\(0\\), so it is not a multiple of \\(10\\). The true statement is about \\(10\\) and \\(5\\).",
        "misconceptionId": "G4-DIVTEST:d17-C"
      },
      {
        "text": "Every number divisible by \\(5\\) is even.",
        "correct": false,
        "feedback": "Chose \"Every number divisible by \\(5\\) is even\". Mixed the test for \\(5\\) with the test for \\(2\\); \\(15\\) is divisible by \\(5\\) and \\(15\\) is odd. The true statement is that every multiple of \\(10\\) is a multiple of \\(5\\).",
        "misconceptionId": "G4-DIVTEST:d17-D"
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIVTEST:d17-A",
        "description": "Chose Every number divisible by \\(5\\) is also divisible by \\(10\\).",
        "rootCause": "Divisibility Test Misapplied — Reversed the true rule; \\(15\\) is divisible by \\(5\\) but ends in \\(5\\), not \\(0\\), so it is not divisible by \\(10\\).",
        "remediation": "The true statement runs from \\(10\\) to \\(5\\)."
      },
      {
        "misconceptionId": "G4-DIVTEST:d17-C",
        "description": "Chose Every even number is divisible by \\(10\\).",
        "rootCause": "Divisibility Test Misapplied — Stretched the test for \\(2\\) to cover \\(10\\); \\(14\\) is even yet ends in \\(4\\), not \\(0\\), so it is not a multiple of \\(10\\).",
        "remediation": "The true statement is about \\(10\\) and \\(5\\)."
      },
      {
        "misconceptionId": "G4-DIVTEST:d17-D",
        "description": "Chose Every number divisible by \\(5\\) is even.",
        "rootCause": "Divisibility Test Misapplied — Mixed the test for \\(5\\) with the test for \\(2\\); \\(15\\) is divisible by \\(5\\) and \\(15\\) is odd.",
        "remediation": "The true statement is that every multiple of \\(10\\) is a multiple of \\(5\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "question": "A shawl border is stitched: square; circle; circle; triangle; square; circle; circle; triangle; square; circle. Which two shapes come next?",
    "options": [
      {
        "text": "circle; triangle",
        "correct": true,
        "feedback": "Correct. The group square; circle; circle; triangle repeats; the row stops after square; circle, so circle; triangle completes the group."
      },
      {
        "text": "triangle; square",
        "correct": false,
        "feedback": "Chose triangle; square. Skipped the second circle of the group; after the 10th shape, one more circle comes before the triangle.",
        "misconceptionId": "G4-REPEAT:d18-B"
      },
      {
        "text": "square; circle",
        "correct": false,
        "feedback": "Chose square; circle. Treated the \\(10\\) shapes as complete groups and started again, but the 10th shape is only the second shape of the third group.",
        "misconceptionId": "G4-REPEAT:d18-C"
      },
      {
        "text": "circle; square",
        "correct": false,
        "feedback": "Chose circle; square. Continued with the second circle but then jumped to a new group, forgetting the triangle that ends each group.",
        "misconceptionId": "G4-INCOMPLETE:d18-D"
      }
    ],
    "backward": "Repeating patterns, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REPEAT:d18-B",
        "description": "Chose triangle; square",
        "rootCause": "Repeating Pattern Position Miscounted — Skipped the second circle of the group; after the 10th shape, one more circle comes before the triangle.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:d18-C",
        "description": "Chose square; circle",
        "rootCause": "Repeating Pattern Position Miscounted — Treated the \\(10\\) shapes as complete groups and started again, but the 10th shape is only the second shape of the third group.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d18-D",
        "description": "Chose circle; square",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Continued with the second circle but then jumped to a new group, forgetting the triangle that ends each group.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "question": "Four number questions are on the board. Without working them out, Kiran must find the one with an odd answer. Which is it?",
    "options": [
      {
        "text": "\\(2346 + 1432\\)",
        "correct": false,
        "feedback": "Chose \\(2346 + 1432\\). Treated even + even as odd; both numbers end in even digits, and even + even is even — the sum is \\(3778\\).",
        "misconceptionId": "G4-PARITY:d19-A"
      },
      {
        "text": "\\(5218 − 1234\\)",
        "correct": false,
        "feedback": "Chose \\(5218 − 1234\\). Judged parity from the thousands digits \\(5\\) and \\(1\\); the ones digits \\(8\\) and \\(4\\) give even − even, which is even — the answer is \\(3984\\).",
        "misconceptionId": "G4-PARITY:d19-B"
      },
      {
        "text": "\\(4521 + 2342\\)",
        "correct": true,
        "feedback": "Correct. \\(4521\\) ends in \\(1\\), odd; \\(2342\\) ends in \\(2\\), even; odd + even is odd, and \\(4521 + 2342 = 6863\\)."
      },
      {
        "text": "\\(3457 − 2341\\)",
        "correct": false,
        "feedback": "Chose \\(3457 − 2341\\). Assumed odd − odd gives an odd answer; one odd cancels the other, so odd − odd is even — the answer is \\(1116\\).",
        "misconceptionId": "G4-PARITY:d19-D"
      }
    ],
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:d19-A",
        "description": "Chose \\(2346 + 1432\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Treated even + even as odd; both numbers end in even digits, and even + even is even — the sum is \\(3778\\).",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:d19-B",
        "description": "Chose \\(5218 − 1234\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Judged parity from the thousands digits \\(5\\) and \\(1\\); the ones digits \\(8\\) and \\(4\\) give even − even, which is even — the answer is \\(3984\\).",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:d19-D",
        "description": "Chose \\(3457 − 2341\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Assumed odd − odd gives an odd answer; one odd cancels the other, so odd − odd is even — the answer is \\(1116\\).",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "question": "A kolam grid has \\(8\\) rows with \\(8\\) dots in each row. Lakshmi rubs out one full row. How many dots are left?",
    "options": [
      {
        "text": "\\(63\\)",
        "correct": false,
        "feedback": "Chose \\(63\\). Subtracted only \\(1\\) dot from \\(64\\) instead of a full row of \\(8\\) dots. \\(8 × 8 = 64\\) and \\(64 − 8 = 56\\).",
        "misconceptionId": "G4-INCOMPLETE:d20-A"
      },
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). Subtracted \\(8\\) twice, as if two rows were rubbed out, but only one row goes. \\(64 − 8 = 56\\).",
        "misconceptionId": "G4-DOUBLE:d20-B"
      },
      {
        "text": "\\(64\\)",
        "correct": false,
        "feedback": "Chose \\(64\\). Multiplied \\(8 × 8\\) and stopped, forgetting to take away the rubbed-out row. \\(64 − 8 = 56\\).",
        "misconceptionId": "G4-INCOMPLETE:d20-C"
      },
      {
        "text": "\\(56\\)",
        "correct": true,
        "feedback": "Correct. The grid has \\(8 × 8 = 64\\) dots, and taking away one row leaves \\(64 − 8 = 56\\)."
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d20-A",
        "description": "Chose \\(63\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only \\(1\\) dot from \\(64\\) instead of a full row of \\(8\\) dots.",
        "remediation": "\\(8 × 8 = 64\\) and \\(64 − 8 = 56\\)."
      },
      {
        "misconceptionId": "G4-DOUBLE:d20-B",
        "description": "Chose \\(48\\)",
        "rootCause": "Number Counted Twice or Left Out — Subtracted \\(8\\) twice, as if two rows were rubbed out, but only one row goes.",
        "remediation": "\\(64 − 8 = 56\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d20-C",
        "description": "Chose \\(64\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(8 × 8\\) and stopped, forgetting to take away the rubbed-out row.",
        "remediation": "\\(64 − 8 = 56\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "One of these numbers is a multiple of both \\(5\\) and \\(10\\). Which is it?",
    "options": [
      {
        "text": "\\(435\\)",
        "correct": false,
        "feedback": "Chose \\(435\\). Checked only the \\(5\\) — \\(435\\) ends in \\(5\\) — but a multiple of \\(10\\) must end in \\(0\\).",
        "misconceptionId": "G4-MULTIPLES:d21-A"
      },
      {
        "text": "\\(430\\)",
        "correct": true,
        "feedback": "Correct. \\(430\\) ends in \\(0\\), so it is in both the fives count and the tens count."
      },
      {
        "text": "\\(432\\)",
        "correct": false,
        "feedback": "Chose \\(432\\). Picked an even number, but ending in \\(2\\) is not ending in \\(0\\); the tens count goes \\(430\\); \\(440\\).",
        "misconceptionId": "G4-DIVTEST:d21-C"
      },
      {
        "text": "\\(304\\)",
        "correct": false,
        "feedback": "Chose \\(304\\). Treated the \\(0\\) inside \\(304\\) as enough, but the ones digit is \\(4\\), so counting in tens misses it.",
        "misconceptionId": "G4-MULTIPLES:d21-D"
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MULTIPLES:d21-A",
        "description": "Chose \\(435\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Checked only the \\(5\\) — \\(435\\) ends in \\(5\\) — but a multiple of \\(10\\) must end in \\(0\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G4-DIVTEST:d21-C",
        "description": "Chose \\(432\\)",
        "rootCause": "Divisibility Test Misapplied — Picked an even number, but ending in \\(2\\) is not ending in \\(0\\); the tens count goes \\(430\\); \\(440\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G4-MULTIPLES:d21-D",
        "description": "Chose \\(304\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Treated the \\(0\\) inside \\(304\\) as enough, but the ones digit is \\(4\\), so counting in tens misses it.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "question": "Look at \\(96\\); \\(48\\); \\(24\\); \\(12\\). Which rule makes each term from the one before?",
    "options": [
      {
        "text": "Subtract \\(48\\) each time",
        "correct": false,
        "feedback": "Chose Subtract \\(48\\) each time. Subtracted \\(48\\) from \\(96\\) and matched \\(48\\), but \\(48 − 48 = 0\\), not \\(24\\) — the rule breaks at the second step.",
        "misconceptionId": "G4-RULE:d22-A"
      },
      {
        "text": "Subtract \\(24\\) each time",
        "correct": false,
        "feedback": "Chose Subtract \\(24\\) each time. Subtracted \\(24\\) from \\(48\\) and matched \\(24\\), but \\(96 − 24 = 72\\), not \\(48\\) — the rule breaks at the first step.",
        "misconceptionId": "G4-RULE:d22-B"
      },
      {
        "text": "Subtract \\(12\\) each time",
        "correct": false,
        "feedback": "Chose Subtract \\(12\\) each time. Subtracted \\(12\\) from \\(24\\) and matched \\(12\\), but \\(96 − 12 = 84\\), not \\(48\\) — the rule breaks at the first step.",
        "misconceptionId": "G4-RULE:d22-C"
      },
      {
        "text": "Divide by \\(2\\) each time",
        "correct": true,
        "feedback": "Correct. \\(96 ÷ 2 = 48\\), \\(48 ÷ 2 = 24\\), \\(24 ÷ 2 = 12\\) — divide by \\(2\\) fits all three steps."
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RULE:d22-A",
        "description": "Chose Subtract \\(48\\) each time",
        "rootCause": "Sequence Rule Misread — Subtracted \\(48\\) from \\(96\\) and matched \\(48\\), but \\(48 − 48 = 0\\), not \\(24\\) — the rule breaks at the second step.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G4-RULE:d22-B",
        "description": "Chose Subtract \\(24\\) each time",
        "rootCause": "Sequence Rule Misread — Subtracted \\(24\\) from \\(48\\) and matched \\(24\\), but \\(96 − 24 = 72\\), not \\(48\\) — the rule breaks at the first step.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G4-RULE:d22-C",
        "description": "Chose Subtract \\(12\\) each time",
        "rootCause": "Sequence Rule Misread — Subtracted \\(12\\) from \\(24\\) and matched \\(12\\), but \\(96 − 12 = 84\\), not \\(48\\) — the rule breaks at the first step.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "question": "Kiran says \\(980\\) is divisible by \\(10\\). Which fact about \\(980\\) proves he is right?",
    "options": [
      {
        "text": "It has a \\(0\\) in it.",
        "correct": false,
        "feedback": "Chose \"It has a \\(0\\) in it\". Accepted a \\(0\\) in any place as proof; \\(908\\) has a \\(0\\) and is not a multiple of \\(10\\). The \\(0\\) must be the ones digit, as in \\(980\\).",
        "misconceptionId": "G4-MULTIPLES:d23-A"
      },
      {
        "text": "It is an even number.",
        "correct": false,
        "feedback": "Chose \"It is an even number\". Swapped in the test for \\(2\\); \\(12\\) is also even and is not a multiple of \\(10\\), so being even proves nothing. The ones digit \\(0\\) is the proof.",
        "misconceptionId": "G4-DIVTEST:d23-B"
      },
      {
        "text": "Its ones digit is \\(0\\).",
        "correct": true,
        "feedback": "Correct. The test for \\(10\\) checks one thing: the ones digit must be \\(0\\); \\(980\\) ends in \\(0\\), so \\(980 = 98 × 10\\)."
      },
      {
        "text": "It is bigger than \\(10\\).",
        "correct": false,
        "feedback": "Chose \"It is bigger than \\(10\\)\". Judged by size; \\(981\\) is bigger than \\(10\\) and is not a multiple of \\(10\\), so size proves nothing. The ones digit \\(0\\) is the proof.",
        "misconceptionId": "G4-MULTIPLES:d23-D"
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MULTIPLES:d23-A",
        "description": "Chose It has a \\(0\\) in it.",
        "rootCause": "Multiple Missed When Counting in a Table — Accepted a \\(0\\) in any place as proof; \\(908\\) has a \\(0\\) and is not a multiple of \\(10\\).",
        "remediation": "The \\(0\\) must be the ones digit, as in \\(980\\)."
      },
      {
        "misconceptionId": "G4-DIVTEST:d23-B",
        "description": "Chose It is an even number.",
        "rootCause": "Divisibility Test Misapplied — Swapped in the test for \\(2\\); \\(12\\) is also even and is not a multiple of \\(10\\), so being even proves nothing.",
        "remediation": "The ones digit \\(0\\) is the proof."
      },
      {
        "misconceptionId": "G4-MULTIPLES:d23-D",
        "description": "Chose It is bigger than \\(10\\).",
        "rootCause": "Multiple Missed When Counting in a Table — Judged by size; \\(981\\) is bigger than \\(10\\) and is not a multiple of \\(10\\), so size proves nothing.",
        "remediation": "The ones digit \\(0\\) is the proof."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "question": "A necklace of \\(30\\) beads repeats the group gold; blue; blue; gold; blue. How many beads are gold?",
    "options": [
      {
        "text": "\\(12\\)",
        "correct": true,
        "feedback": "Correct. \\(30 ÷ 5 = 6\\) full groups, and each group holds gold twice, at the 1st and 4th beads: \\(6 × 2 = 12\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Counted one gold in each group, but every group of five holds \\(2\\) golds, so there are \\(6 × 2 = 12\\).",
        "misconceptionId": "G4-REPEAT:d24-B"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Counted the blue beads, \\(3\\) in each of the \\(6\\) groups; the question asks for gold.",
        "misconceptionId": "G4-WRONGQ:d24-C"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Divided \\(30\\) by the \\(3\\) blue beads in a group; divide by the group length \\(5\\) instead, then multiply by \\(2\\).",
        "misconceptionId": "G4-REPEAT:d24-D"
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REPEAT:d24-B",
        "description": "Chose \\(6\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Counted one gold in each group, but every group of five holds \\(2\\) golds, so there are \\(6 × 2 = 12\\).",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-WRONGQ:d24-C",
        "description": "Chose \\(18\\)",
        "rootCause": "Wrong Value Reported — Counted the blue beads, \\(3\\) in each of the \\(6\\) groups; the question asks for gold.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-REPEAT:d24-D",
        "description": "Chose \\(10\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Divided \\(30\\) by the \\(3\\) blue beads in a group; divide by the group length \\(5\\) instead, then multiply by \\(2\\).",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "question": "Kabir adds the pages of two books, \\(576\\) pages and \\(239\\) pages. Without adding, is his total odd or even, and why?",
    "options": [
      {
        "text": "Even, because the larger number, \\(576\\), is even and decides the answer.",
        "correct": false,
        "feedback": "Chose \"even, the larger number decides\". Let the larger number set the answer; the size of a number does not decide, and an even number plus an odd number always leaves one unpaired, so the total is odd — \\(576 + 239 = 815\\).",
        "misconceptionId": "G4-COMPARE:r1-A"
      },
      {
        "text": "Even, because adding the ones digits \\(6 + 9 = 15\\) carries a \\(1\\), and a carry makes the answer even.",
        "correct": false,
        "feedback": "Chose \"even, a carry makes it even\". Treated the carry as changing odd and even; the ones digit of the answer is what counts, and \\(6 + 9 = 15\\) has the ones digit \\(5\\), so the total is odd — \\(576 + 239 = 815\\).",
        "misconceptionId": "G4-PARITY:r1-B"
      },
      {
        "text": "Odd, because an even number plus an odd number gives an odd answer.",
        "correct": true,
        "feedback": "Correct. \\(576\\) ends in \\(6\\), so it is even; \\(239\\) ends in \\(9\\), so it is odd; even + odd is odd — \\(576 + 239 = 815\\)."
      },
      {
        "text": "Odd, because \\(576\\) and \\(239\\) are both odd.",
        "correct": false,
        "feedback": "Chose \"odd, both odd\". Judged \\(576\\) by its hundreds digit \\(5\\); \\(576\\) ends in \\(6\\), so it is even, and even + odd gives the odd answer \\(815\\).",
        "misconceptionId": "G4-PARITY:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for telling whether a sum is odd or even without adding.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPARE:r1-A",
        "description": "Chose Even, because the larger number, \\(576\\), is even and decides the answer.",
        "rootCause": "Values Not Actually Compared — The larger number decides\".",
        "remediation": "Let the larger number set the answer; the size of a number does not decide, and an even number plus an odd number always leaves one unpaired, so the total is odd — \\(576 + 239 = 815\\)."
      },
      {
        "misconceptionId": "G4-PARITY:r1-B",
        "description": "Chose Even, because adding the ones digits \\(6 + 9 = 15\\) carries a \\(1\\), and a carry makes the answer even.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — A carry makes it even\".",
        "remediation": "Treated the carry as changing odd and even; the ones digit of the answer is what counts, and \\(6 + 9 = 15\\) has the ones digit \\(5\\), so the total is odd — \\(576 + 239 = 815\\)."
      },
      {
        "misconceptionId": "G4-PARITY:r1-D",
        "description": "Chose Odd, because \\(576\\) and \\(239\\) are both odd.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Both odd\".",
        "remediation": "Judged \\(576\\) by its hundreds digit \\(5\\); \\(576\\) ends in \\(6\\), so it is even, and even + odd gives the odd answer \\(815\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "question": "Nikhil wants to share \\(48\\) laddus equally among some children with none left over. Which of these numbers of children will NOT work?",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 6 = 42\\) and \\(7 × 7 = 49\\), so the sevens count skips \\(48\\) and \\(7\\) is not a factor of \\(48\\)."
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). Thought \\(1\\) child is too small a number to be a factor, but \\(1 × 48 = 48\\), so \\(1\\) child gets all \\(48\\) and \\(1\\) is a factor. \\(7\\) does not divide \\(48\\).",
        "misconceptionId": "G4-FACTORS:r2-B"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Doubled \\(16\\) to \\(32\\) and then to \\(64\\), skipping \\(48\\), and decided \\(16\\) does not divide \\(48\\); but \\(16 × 3 = 48\\), so \\(16\\) is a factor. \\(7\\) does not divide \\(48\\).",
        "misconceptionId": "G4-FACTORS:r2-C"
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Judged \\(24\\) too big to be a factor of \\(48\\), but \\(24 × 2 = 48\\), so \\(24\\) is a factor. \\(7\\) does not divide \\(48\\).",
        "misconceptionId": "G4-FACTORS:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the number that is not a factor of \\(36\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FACTORS:r2-B",
        "description": "Chose \\(1\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Thought \\(1\\) child is too small a number to be a factor, but \\(1 × 48 = 48\\), so \\(1\\) child gets all \\(48\\) and \\(1\\) is a factor.",
        "remediation": "\\(7\\) does not divide \\(48\\)."
      },
      {
        "misconceptionId": "G4-FACTORS:r2-C",
        "description": "Chose \\(16\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Doubled \\(16\\) to \\(32\\) and then to \\(64\\), skipping \\(48\\), and decided \\(16\\) does not divide \\(48\\); but \\(16 × 3 = 48\\), so \\(16\\) is a factor.",
        "remediation": "\\(7\\) does not divide \\(48\\)."
      },
      {
        "misconceptionId": "G4-FACTORS:r2-D",
        "description": "Chose \\(24\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Judged \\(24\\) too big to be a factor of \\(48\\), but \\(24 × 2 = 48\\), so \\(24\\) is a factor.",
        "remediation": "\\(7\\) does not divide \\(48\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "Teja has \\(52\\) stickers. Which of these step sizes, counted from zero, lands exactly on \\(52\\)?",
    "options": [
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Matched the first digit of \\(52\\) to \\(5\\), but counting in fives goes \\(50\\); \\(55\\), skipping \\(52\\).",
        "misconceptionId": "G4-MULTIPLES:r3-A"
      },
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(52 = 4 × 13\\), so counting in fours — \\(4\\); \\(8\\); \\(12\\); …; \\(48\\); \\(52\\) — says it."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Added the digits \\(5 + 2 = 7\\) and took \\(7\\) as the step, but counting in sevens goes \\(49\\); \\(56\\), skipping \\(52\\).",
        "misconceptionId": "G4-MULTIPLES:r3-C"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Divided \\(52\\) by \\(3\\), got \\(17\\) remainder \\(1\\), and ignored the remainder; counting in threes goes \\(51\\); \\(54\\), skipping \\(52\\).",
        "misconceptionId": "G4-REMAINDER:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding which number \\(64\\) is a multiple of.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MULTIPLES:r3-A",
        "description": "Chose \\(5\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Matched the first digit of \\(52\\) to \\(5\\), but counting in fives goes \\(50\\); \\(55\\), skipping \\(52\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G4-MULTIPLES:r3-C",
        "description": "Chose \\(7\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Added the digits \\(5 + 2 = 7\\) and took \\(7\\) as the step, but counting in sevens goes \\(49\\); \\(56\\), skipping \\(52\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G4-REMAINDER:r3-D",
        "description": "Chose \\(3\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Divided \\(52\\) by \\(3\\), got \\(17\\) remainder \\(1\\), and ignored the remainder; counting in threes goes \\(51\\); \\(54\\), skipping \\(52\\).",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "question": "Ravi writes the sequence \\(160\\); \\(80\\); \\(40\\); \\(20\\). What comes next?",
    "options": [
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Repeated the last given term instead of stepping on; the rule divides by \\(2\\), so \\(20 ÷ 2 = 10\\).",
        "misconceptionId": "G4-RULE:r4-A"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Dropped the zero of \\(20\\), which divides by \\(10\\); the rule divides by \\(2\\), so \\(20 ÷ 2 = 10\\).",
        "misconceptionId": "G4-RULE:r4-B"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Multiplied \\(20\\) by \\(2\\), running the rule backwards; the terms are falling, so \\(20 ÷ 2 = 10\\).",
        "misconceptionId": "G4-TABLES:r4-C"
      },
      {
        "text": "\\(10\\)",
        "correct": true,
        "feedback": "Correct. Each term is half the one before: \\(160 ÷ 2 = 80\\), \\(80 ÷ 2 = 40\\), \\(40 ÷ 2 = 20\\), so the next is \\(20 ÷ 2 = 10\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for continuing a halving sequence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RULE:r4-A",
        "description": "Chose \\(20\\)",
        "rootCause": "Sequence Rule Misread — Repeated the last given term instead of stepping on; the rule divides by \\(2\\), so \\(20 ÷ 2 = 10\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G4-RULE:r4-B",
        "description": "Chose \\(2\\)",
        "rootCause": "Sequence Rule Misread — Dropped the zero of \\(20\\), which divides by \\(10\\); the rule divides by \\(2\\), so \\(20 ÷ 2 = 10\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G4-TABLES:r4-C",
        "description": "Chose \\(40\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Multiplied \\(20\\) by \\(2\\), running the rule backwards; the terms are falling, so \\(20 ÷ 2 = 10\\).",
        "remediation": "Say the table fact slowly or count up in the table, then check it with the inverse."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "question": "Teja wants to check whether \\(7200\\) is divisible by \\(100\\) without dividing. What should he look at?",
    "options": [
      {
        "text": "whether the number is bigger than \\(100\\)",
        "correct": false,
        "feedback": "Chose \"whether the number is bigger than \\(100\\)\". Judged by size; \\(150\\) is bigger than \\(100\\) and is not a multiple of \\(100\\). The last two digits decide.",
        "misconceptionId": "G4-MULTIPLES:r5-A"
      },
      {
        "text": "the last two digits, which must both be \\(0\\)",
        "correct": true,
        "feedback": "Correct. A multiple of \\(100\\) ends in \\(00\\), so check the last two digits: \\(7200\\) ends in \\(00\\) and \\(7200 = 72 × 100\\)."
      },
      {
        "text": "whether its digits add up to a multiple of \\(10\\)",
        "correct": false,
        "feedback": "Chose \"whether its digits add up to a multiple of \\(10\\)\". Applied a digit-sum idea; \\(280\\) has digits adding to \\(10\\) yet ends in \\(80\\), while \\(7200\\) has digits adding to \\(9\\) and is a multiple of \\(100\\). Only the last two digits decide.",
        "misconceptionId": "G4-MULTIPLES:r5-C"
      },
      {
        "text": "whether it ends in \\(0\\) or \\(50\\)",
        "correct": false,
        "feedback": "Chose \"whether it ends in \\(0\\) or \\(50\\)\". Accepted the ending \\(50\\) because two fifties make \\(100\\); \\(150\\) ends in \\(50\\) and is not a multiple of \\(100\\). Only the ending \\(00\\) works.",
        "misconceptionId": "G4-DIVTEST:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding which part of a number decides divisibility by \\(100\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MULTIPLES:r5-A",
        "description": "Chose whether the number is bigger than \\(100\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Judged by size; \\(150\\) is bigger than \\(100\\) and is not a multiple of \\(100\\).",
        "remediation": "The last two digits decide."
      },
      {
        "misconceptionId": "G4-MULTIPLES:r5-C",
        "description": "Chose whether its digits add up to a multiple of \\(10\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Applied a digit-sum idea; \\(280\\) has digits adding to \\(10\\) yet ends in \\(80\\), while \\(7200\\) has digits adding to \\(9\\) and is a multiple of \\(100\\).",
        "remediation": "Only the last two digits decide."
      },
      {
        "misconceptionId": "G4-DIVTEST:r5-D",
        "description": "Chose whether it ends in \\(0\\) or \\(50\\)",
        "rootCause": "Divisibility Test Misapplied — Accepted the ending \\(50\\) because two fifties make \\(100\\); \\(150\\) ends in \\(50\\) and is not a multiple of \\(100\\).",
        "remediation": "Only the ending \\(00\\) works."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "question": "Houses on a lane are painted in the repeating order orange; white; white; white, starting with an orange house at number \\(1\\). Which of these house numbers is painted orange?",
    "options": [
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Put the orange houses at the multiples of \\(4\\), but the first orange house is number \\(1\\), so the orange houses are \\(1\\); \\(5\\); \\(9\\); \\(13\\).",
        "misconceptionId": "G4-MULTIPLES:r6-A"
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). Looked for a number ending in \\(1\\) like the first house; the orange houses repeat every 4th house — \\(1\\); \\(5\\); \\(9\\); \\(13\\) — and \\(11\\) falls on a white house.",
        "misconceptionId": "G4-DIVTEST:r6-B"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Counted every 3rd house, \\(1\\); \\(4\\); \\(7\\); \\(10\\), using the number of white houses as the repeat length; the whole group is \\(4\\) houses long, so orange houses are \\(1\\); \\(5\\); \\(9\\); \\(13\\).",
        "misconceptionId": "G4-COUNT:r6-C"
      },
      {
        "text": "\\(13\\)",
        "correct": true,
        "feedback": "Correct. Orange houses come every 4th house starting at \\(1\\): \\(1\\); \\(5\\); \\(9\\); \\(13\\). So house \\(13\\) is orange."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding which seat in a repeating row holds a boy.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MULTIPLES:r6-A",
        "description": "Chose \\(12\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Put the orange houses at the multiples of \\(4\\), but the first orange house is number \\(1\\), so the orange houses are \\(1\\); \\(5\\); \\(9\\); \\(13\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G4-DIVTEST:r6-B",
        "description": "Chose \\(11\\)",
        "rootCause": "Divisibility Test Misapplied — Looked for a number ending in \\(1\\) like the first house; the orange houses repeat every 4th house — \\(1\\); \\(5\\); \\(9\\); \\(13\\) — and \\(11\\) falls on a white house.",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G4-COUNT:r6-C",
        "description": "Chose \\(10\\)",
        "rootCause": "Counting Off-By-One — Counted every 3rd house, \\(1\\); \\(4\\); \\(7\\); \\(10\\), using the number of white houses as the repeat length; the whole group is \\(4\\) houses long, so orange houses are \\(1\\); \\(5\\); \\(9\\); \\(13\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "question": "Farida writes four subtractions on the board and asks which answer is even, without working them out. Which difference is even?",
    "options": [
      {
        "text": "\\(724 − 641\\)",
        "correct": false,
        "feedback": "Chose \\(724 − 641\\). Judged by the tens digits \\(2\\) and \\(4\\), which are both even; only the ones digits decide, and \\(4 − 1\\) is even − odd, which is odd — \\(724 − 641 = 83\\).",
        "misconceptionId": "G4-PARITY:r7-A"
      },
      {
        "text": "\\(417 − 352\\)",
        "correct": false,
        "feedback": "Chose \\(417 − 352\\). Added every digit of both numbers, \\(4 + 1 + 7 + 3 + 5 + 2 = 22\\), which is even, and used that as the parity of the answer; the ones digits give \\(7 − 2\\), odd − even, which is odd — \\(417 − 352 = 65\\).",
        "misconceptionId": "G4-PARITY:r7-B"
      },
      {
        "text": "\\(926 − 348\\)",
        "correct": true,
        "feedback": "Correct. \\(926\\) and \\(348\\) both end in even digits, and even − even is even: \\(926 − 348 = 578\\)."
      },
      {
        "text": "\\(362 − 145\\)",
        "correct": false,
        "feedback": "Chose \\(362 − 145\\). Gave the answer the parity of the first number, \\(362\\), which is even; the ones digits give \\(2 − 5\\), even − odd, which is odd — \\(362 − 145 = 217\\).",
        "misconceptionId": "G4-PARITY:r7-D"
      }
    ],
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:r7-A",
        "description": "Chose \\(724 − 641\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Judged by the tens digits \\(2\\) and \\(4\\), which are both even; only the ones digits decide, and \\(4 − 1\\) is even − odd, which is odd — \\(724 − 641 = 83\\).",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:r7-B",
        "description": "Chose \\(417 − 352\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Added every digit of both numbers, \\(4 + 1 + 7 + 3 + 5 + 2 = 22\\), which is even, and used that as the parity of the answer; the ones digits give \\(7 − 2\\), odd − even, which is odd — \\(417 − 352 = 65\\).",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:r7-D",
        "description": "Chose \\(362 − 145\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Gave the answer the parity of the first number, \\(362\\), which is even; the ones digits give \\(2 − 5\\), even − odd, which is odd — \\(362 − 145 = 217\\).",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "question": "A school hall has \\(9\\) rows of chairs with \\(9\\) chairs in each row. One whole row is taken away for a stage. How many chairs are left?",
    "options": [
      {
        "text": "\\(72\\)",
        "correct": true,
        "feedback": "Correct. The hall has \\(9 × 9 = 81\\) chairs, and taking away one row of \\(9\\) leaves \\(81 − 9 = 72\\)."
      },
      {
        "text": "\\(64\\)",
        "correct": false,
        "feedback": "Chose \\(64\\). Took one off both the number of rows and the chairs in each row, \\(8 × 8\\), but only one row of \\(9\\) goes. \\(81 − 9 = 72\\).",
        "misconceptionId": "G4-PARTIAL:r8-B"
      },
      {
        "text": "\\(81\\)",
        "correct": false,
        "feedback": "Chose \\(81\\). Multiplied \\(9 × 9\\) and stopped, forgetting to take away the removed row. \\(81 − 9 = 72\\).",
        "misconceptionId": "G4-INCOMPLETE:r8-C"
      },
      {
        "text": "\\(90\\)",
        "correct": false,
        "feedback": "Chose \\(90\\). Added the row of \\(9\\) chairs to \\(81\\) instead of taking it away. \\(9 × 9 = 81\\) and \\(81 − 9 = 72\\).",
        "misconceptionId": "G4-OPSWAP:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the dots left when one row of an \\(8\\) by \\(8\\) grid is rubbed out.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARTIAL:r8-B",
        "description": "Chose \\(64\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Took one off both the number of rows and the chairs in each row, \\(8 × 8\\), but only one row of \\(9\\) goes.",
        "remediation": "\\(81 − 9 = 72\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r8-C",
        "description": "Chose \\(81\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(9 × 9\\) and stopped, forgetting to take away the removed row.",
        "remediation": "\\(81 − 9 = 72\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:r8-D",
        "description": "Chose \\(90\\)",
        "rootCause": "Wrong Operation Substituted — Added the row of \\(9\\) chairs to \\(81\\) instead of taking it away.",
        "remediation": "\\(9 × 9 = 81\\) and \\(81 − 9 = 72\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "The houses on a lane have the numbers below. Only one house number is reached by counting in fives and also by counting in tens. Which house is it?",
    "options": [
      {
        "text": "\\(760\\)",
        "correct": true,
        "feedback": "Correct. \\(760\\) ends in \\(0\\), so it is in both the fives count and the tens count."
      },
      {
        "text": "\\(452\\)",
        "correct": false,
        "feedback": "Chose \\(452\\). Looked at the tens digit \\(5\\) instead of the ones digit; the ones digit of \\(452\\) is \\(2\\), so neither count lands on it.",
        "misconceptionId": "G4-WRONGOP:r9-B"
      },
      {
        "text": "\\(267\\)",
        "correct": false,
        "feedback": "Chose \\(267\\). Added the digits \\(2 + 6 + 7 = 15\\) and took the multiple of \\(5\\) as a sign of the fives and tens counts; the digit sum does not decide, and \\(267\\) ends in \\(7\\).",
        "misconceptionId": "G4-MULTIPLES:r9-C"
      },
      {
        "text": "\\(485\\)",
        "correct": false,
        "feedback": "Chose \\(485\\). Checked only the \\(5\\) — \\(485\\) ends in \\(5\\) — but a multiple of \\(10\\) must end in \\(0\\).",
        "misconceptionId": "G4-MULTIPLES:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a number that is a multiple of both \\(5\\) and \\(10\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r9-B",
        "description": "Chose \\(452\\)",
        "rootCause": "Wrong Operation Substituted — Looked at the tens digit \\(5\\) instead of the ones digit; the ones digit of \\(452\\) is \\(2\\), so neither count lands on it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-MULTIPLES:r9-C",
        "description": "Chose \\(267\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Added the digits \\(2 + 6 + 7 = 15\\) and took the multiple of \\(5\\) as a sign of the fives and tens counts; the digit sum does not decide, and \\(267\\) ends in \\(7\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G4-MULTIPLES:r9-D",
        "description": "Chose \\(485\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Checked only the \\(5\\) — \\(485\\) ends in \\(5\\) — but a multiple of \\(10\\) must end in \\(0\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "question": "The tiles in the rows of a pyramid design number \\(3\\); \\(6\\); \\(12\\); \\(24\\). Which rule gives every step?",
    "options": [
      {
        "text": "Add \\(3\\) each time",
        "correct": false,
        "feedback": "Chose Add \\(3\\) each time. Added \\(3\\) to \\(3\\) and matched \\(6\\), but \\(6 + 3 = 9\\), not \\(12\\) — the rule breaks at the second step.",
        "misconceptionId": "G4-RULE:r10-A"
      },
      {
        "text": "Multiply by \\(3\\) each time",
        "correct": false,
        "feedback": "Chose Multiply by \\(3\\) each time. Used the first term \\(3\\) as the multiplier; \\(3 × 3 = 9\\), not \\(6\\) — the rule breaks at the first step.",
        "misconceptionId": "G4-RULE:r10-B"
      },
      {
        "text": "Multiply by \\(8\\) each time",
        "correct": false,
        "feedback": "Chose Multiply by \\(8\\) each time. Compared the first and last terms, \\(3\\) and \\(24\\), and used that whole jump as the rule; \\(3 × 8 = 24\\), but \\(3 × 8\\) is not \\(6\\) — the rule breaks at the first step.",
        "misconceptionId": "G4-RULE:r10-C"
      },
      {
        "text": "Multiply by \\(2\\) each time",
        "correct": true,
        "feedback": "Correct. \\(3 × 2 = 6\\), \\(6 × 2 = 12\\), \\(12 × 2 = 24\\) — multiply by \\(2\\) fits all three steps."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the rule of a doubling sequence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RULE:r10-A",
        "description": "Chose Add \\(3\\) each time",
        "rootCause": "Sequence Rule Misread — Added \\(3\\) to \\(3\\) and matched \\(6\\), but \\(6 + 3 = 9\\), not \\(12\\) — the rule breaks at the second step.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G4-RULE:r10-B",
        "description": "Chose Multiply by \\(3\\) each time",
        "rootCause": "Sequence Rule Misread — Used the first term \\(3\\) as the multiplier; \\(3 × 3 = 9\\), not \\(6\\) — the rule breaks at the first step.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G4-RULE:r10-C",
        "description": "Chose Multiply by \\(8\\) each time",
        "rootCause": "Sequence Rule Misread — Compared the first and last terms, \\(3\\) and \\(24\\), and used that whole jump as the rule; \\(3 × 8 = 24\\), but \\(3 × 8\\) is not \\(6\\) — the rule breaks at the first step.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "question": "Anil has \\(630\\) pencils and wants to tie them in bundles of \\(10\\) with none left over. Which fact about \\(630\\) proves he can?",
    "options": [
      {
        "text": "Its digits add up to \\(9\\).",
        "correct": false,
        "feedback": "Chose \"Its digits add up to \\(9\\)\". Applied a digit-sum idea from other tests; \\(54\\) also has digits adding to \\(9\\) and is not a multiple of \\(10\\), so the digit sum proves nothing. The ones digit \\(0\\) is the proof.",
        "misconceptionId": "G4-MULTIPLES:r11-A"
      },
      {
        "text": "It is divisible by \\(5\\).",
        "correct": false,
        "feedback": "Chose \"It is divisible by \\(5\\)\". Used the test for \\(5\\); \\(25\\) is divisible by \\(5\\) and is not a multiple of \\(10\\), so that proves nothing. The ones digit \\(0\\) is the proof.",
        "misconceptionId": "G4-DIVTEST:r11-B"
      },
      {
        "text": "Its ones digit is \\(0\\).",
        "correct": true,
        "feedback": "Correct. The test for \\(10\\) checks one thing: the ones digit must be \\(0\\); \\(630\\) ends in \\(0\\), so \\(630 = 63 × 10\\)."
      },
      {
        "text": "It is an even number.",
        "correct": false,
        "feedback": "Chose \"It is an even number\". Swapped in the test for \\(2\\); \\(14\\) is also even and is not a multiple of \\(10\\), so being even proves nothing. The ones digit \\(0\\) is the proof.",
        "misconceptionId": "G4-DIVTEST:r11-D"
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MULTIPLES:r11-A",
        "description": "Chose Its digits add up to \\(9\\).",
        "rootCause": "Multiple Missed When Counting in a Table — Applied a digit-sum idea from other tests; \\(54\\) also has digits adding to \\(9\\) and is not a multiple of \\(10\\), so the digit sum proves nothing.",
        "remediation": "The ones digit \\(0\\) is the proof."
      },
      {
        "misconceptionId": "G4-DIVTEST:r11-B",
        "description": "Chose It is divisible by \\(5\\).",
        "rootCause": "Divisibility Test Misapplied — Used the test for \\(5\\); \\(25\\) is divisible by \\(5\\) and is not a multiple of \\(10\\), so that proves nothing.",
        "remediation": "The ones digit \\(0\\) is the proof."
      },
      {
        "misconceptionId": "G4-DIVTEST:r11-D",
        "description": "Chose It is an even number.",
        "rootCause": "Divisibility Test Misapplied — Swapped in the test for \\(2\\); \\(14\\) is also even and is not a multiple of \\(10\\), so being even proves nothing.",
        "remediation": "The ones digit \\(0\\) is the proof."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "question": "Madhuri embroiders a border: flower; leaf; leaf; bud; flower; leaf; leaf; bud; flower; leaf; leaf. Which two shapes come next?",
    "options": [
      {
        "text": "flower; leaf",
        "correct": false,
        "feedback": "Chose flower; leaf. Treated the \\(11\\) shapes as complete groups and started again, but the 11th shape is only the third shape of the third group.",
        "misconceptionId": "G4-REPEAT:r12-A"
      },
      {
        "text": "bud; flower",
        "correct": true,
        "feedback": "Correct. The group flower; leaf; leaf; bud repeats; the row stops after flower; leaf; leaf, so bud completes the group and flower begins the next."
      },
      {
        "text": "leaf; bud",
        "correct": false,
        "feedback": "Chose leaf; bud. Gave one more leaf because each group has two leaves, but both leaves of this group are already stitched, so the bud comes first and then a flower.",
        "misconceptionId": "G4-REPEAT:r12-C"
      },
      {
        "text": "flower; bud",
        "correct": false,
        "feedback": "Chose flower; bud. Read the pattern backwards from the last leaf; the border runs forward, so after the leaf comes the bud, then a flower.",
        "misconceptionId": "G4-OTHER:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finishing a repeating shape border.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REPEAT:r12-A",
        "description": "Chose flower; leaf",
        "rootCause": "Repeating Pattern Position Miscounted — Treated the \\(11\\) shapes as complete groups and started again, but the 11th shape is only the third shape of the third group.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:r12-C",
        "description": "Chose leaf; bud",
        "rootCause": "Repeating Pattern Position Miscounted — Gave one more leaf because each group has two leaves, but both leaves of this group are already stitched, so the bud comes first and then a flower.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-OTHER:r12-D",
        "description": "Chose flower; bud",
        "rootCause": "Not Yet Grouped (Grade 4) — Read the pattern backwards from the last leaf; the border runs forward, so after the leaf comes the bud, then a flower.",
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
  title: "Factors, Multiples and Patterns — Advanced Core",
  subtitle: "Grade 4 · Level 2 · Advanced Core",
  description: "Odd and even numbers, multiples, divisibility rules, factors and square numbers, number sequences, and repeating patterns and testing statements — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with questions that take two steps or use bigger numbers. It is untimed. Write your working on paper before you choose. A box like □ stands for a missing digit.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
