// Counting and Logic — Grade 7, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch13-counting-logic-level-3.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch13CountingLogicL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-13-counting-logic";
const CHAPTER_NAME = "Counting and Logic";
const LEVEL = 3;

const CLUSTER_NAMES = {
  "C1": "Systematic listing and fence-post",
  "C2": "Rule of product with constraints",
  "C3": "Ordered and unordered selections, arrangements with a condition",
  "C4": "Casework, complement, overlap and extremal",
  "C5": "Deduction",
  "C6": "Synthesis: counting with a second idea"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Systematic listing and fence-post",
    "question": "Dev picks two different cards from a box and adds their numbers. Writing the totals in a fixed order, how many different totals can he get? List: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(7\\), \\(11\\)",
    "options": [
      {
        "text": "\\(15\\) numbers",
        "correct": false,
        "feedback": "Chose \\(15\\) numbers. Counted all \\(15\\) pairs of cards; the total \\(5\\) is made twice (\\(1 + 4\\) and \\(2 + 3\\)), so it is one total and there are \\(14\\) numbers.",
        "misconceptionId": "G7-PROBTOTAL:w1-A"
      },
      {
        "text": "\\(16\\) numbers",
        "correct": false,
        "feedback": "Chose \\(16\\) numbers. Counted every whole number from \\(3\\) to \\(18\\); the totals \\(16\\) and \\(17\\) cannot be made, so there are \\(14\\) numbers.",
        "misconceptionId": "G7-PROBTOTAL:w1-B"
      },
      {
        "text": "\\(14\\) numbers",
        "correct": true,
        "feedback": "Correct. In order the totals are \\(3\\), \\(4\\), \\(5\\), \\(8\\), \\(12\\) (with card \\(1\\)), \\(5\\), \\(6\\), \\(9\\), \\(13\\) (with card \\(2\\)), \\(7\\), \\(10\\), \\(14\\) (with card \\(3\\)), \\(11\\), \\(15\\) (with card \\(4\\)) and \\(18\\); the total \\(5\\) appears twice, so there are \\(14\\) numbers."
      },
      {
        "text": "\\(13\\) numbers",
        "correct": false,
        "feedback": "Chose \\(13\\) numbers. Took out both totals of \\(5\\) because they repeat; a repeat is still one total that can be made, so it stays once and there are \\(14\\) numbers.",
        "misconceptionId": "G7-REPEATRULE:w1-D"
      }
    ],
    "retryHint": "Write the totals card by card in order, then cross out a total that has already appeared.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:w1-A",
        "description": "Chose \\(15\\) numbers",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted all \\(15\\) pairs of cards; the total \\(5\\) is made twice (\\(1 + 4\\) and \\(2 + 3\\)), so it is one total and there are \\(14\\) numbers.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:w1-B",
        "description": "Chose \\(16\\) numbers",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted every whole number from \\(3\\) to \\(18\\); the totals \\(16\\) and \\(17\\) cannot be made, so there are \\(14\\) numbers.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-REPEATRULE:w1-D",
        "description": "Chose \\(13\\) numbers",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Took out both totals of \\(5\\) because they repeat; a repeat is still one total that can be made, so it stays once and there are \\(14\\) numbers.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "question": "A camp has \\(30\\) pupils. \\(21\\) of them swim and \\(17\\) of them cycle. What is the least number of pupils who do both?",
    "options": [
      {
        "text": "\\(38\\) pupils",
        "correct": false,
        "feedback": "Chose \\(38\\) pupils. Added the two groups \\((21 + 17 = 38)\\) and gave that as the overlap; \\(38\\) is \\(8\\) more than the \\(30\\) pupils, and those \\(8\\) are counted twice, so \\(38 − 30 = 8\\) pupils.",
        "misconceptionId": "G7-ORDERMATTERS:w2-A"
      },
      {
        "text": "\\(17\\) pupils",
        "correct": false,
        "feedback": "Chose \\(17\\) pupils. Gave the smaller group, which is the greatest overlap; the least overlap is \\(21 + 17 − 30 = 8\\) pupils.",
        "misconceptionId": "G7-BOUNDS:w2-B"
      },
      {
        "text": "\\(4\\) pupils",
        "correct": false,
        "feedback": "Chose \\(4\\) pupils. Took the difference of the two groups \\((21 − 17 = 4)\\); the pupils beyond the \\(30\\) must do both, so \\(21 + 17 − 30 = 8\\) pupils.",
        "misconceptionId": "G7-OVERLAP:w2-C"
      },
      {
        "text": "\\(8\\) pupils",
        "correct": true,
        "feedback": "Correct. The two groups count \\(21 + 17 = 38\\) places for only \\(30\\) pupils, so at least \\(38 − 30 = 8\\) pupils are counted twice and do both."
      }
    ],
    "retryHint": "Add the two groups, then see how many more than the whole camp that is.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ORDERMATTERS:w2-A",
        "description": "Chose \\(38\\) pupils",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Added the two groups \\((21 + 17 = 38)\\) and gave that as the overlap; \\(38\\) is \\(8\\) more than the \\(30\\) pupils, and those \\(8\\) are counted twice, so \\(38 − 30 = 8\\) pupils.",
        "remediation": "Read whether order matters. If AB and BA are the same, count each pair once (divide ordered counts by 2). If order matters, count both."
      },
      {
        "misconceptionId": "G7-BOUNDS:w2-B",
        "description": "Chose \\(17\\) pupils",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Gave the smaller group, which is the greatest overlap; the least overlap is \\(21 + 17 − 30 = 8\\) pupils.",
        "remediation": "Least overlap: the two totals added minus the whole group (or 0). Greatest overlap: the smaller group, unless another condition caps it."
      },
      {
        "misconceptionId": "G7-OVERLAP:w2-C",
        "description": "Chose \\(4\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the difference of the two groups \\((21 − 17 = 4)\\); the pupils beyond the \\(30\\) must do both, so \\(21 + 17 − 30 = 8\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "question": "A bike lock has \\(3\\) digits, each from \\(0\\), \\(1\\), \\(2\\), \\(3\\), \\(4\\), and digits may repeat. A code cannot begin with \\(0\\). How many codes are there?",
    "options": [
      {
        "text": "\\(100\\) codes",
        "correct": true,
        "feedback": "Correct. The first digit has \\(4\\) choices (\\(1\\) to \\(4\\)), and the second and third digits have \\(5\\) choices each, so there are \\(4 × 5 × 5 = 100\\) codes."
      },
      {
        "text": "\\(80\\) codes",
        "correct": false,
        "feedback": "Chose \\(80\\) codes. Took \\(0\\) away from the last digit too \\((4 × 5 × 4)\\); only the first digit cannot be \\(0\\), so there are \\(4 × 5 × 5 = 100\\) codes.",
        "misconceptionId": "G7-CONDITION:w3-B"
      },
      {
        "text": "\\(125\\) codes",
        "correct": false,
        "feedback": "Chose \\(125\\) codes. Let the first digit be \\(0\\) as well \\((5 × 5 × 5)\\); the first digit has only \\(4\\) choices, so there are \\(4 × 5 × 5 = 100\\) codes.",
        "misconceptionId": "G7-INCOMPLETE:w3-C"
      },
      {
        "text": "\\(14\\) codes",
        "correct": false,
        "feedback": "Chose \\(14\\) codes. Added the \\(4\\), \\(5\\) and \\(5\\) choices \\((4 + 5 + 5 = 14)\\); the choices for the three places combine, so there are \\(4 × 5 × 5 = 100\\) codes.",
        "misconceptionId": "G7-PRODRULE:w3-D"
      }
    ],
    "retryHint": "Write which digits the first place can take, then which digits the other two places can take.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONDITION:w3-B",
        "description": "Chose \\(80\\) codes",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Took \\(0\\) away from the last digit too \\((4 × 5 × 4)\\); only the first digit cannot be \\(0\\), so there are \\(4 × 5 × 5 = 100\\) codes.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w3-C",
        "description": "Chose \\(125\\) codes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Let the first digit be \\(0\\) as well \\((5 × 5 × 5)\\); the first digit has only \\(4\\) choices, so there are \\(4 × 5 × 5 = 100\\) codes.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-PRODRULE:w3-D",
        "description": "Chose \\(14\\) codes",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(4\\), \\(5\\) and \\(5\\) choices \\((4 + 5 + 5 = 14)\\); the choices for the three places combine, so there are \\(4 × 5 × 5 = 100\\) codes.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Deduction",
    "question": "Six teams each play every other team once, so there are \\(15\\) matches and no draws. The table shows each team's wins. How many wins do the Kites have? Table: Columns wins; Lions — \\(5\\); Tigers — \\(4\\); Kites — ☐; Hawks — \\(2\\); Eagles — \\(1\\); Owls — \\(0\\)",
    "options": [
      {
        "text": "\\(12\\) wins",
        "correct": false,
        "feedback": "Chose \\(12\\) wins. Added the wins that are shown \\((5 + 4 + 2 + 1 + 0 = 12)\\) and stopped; the \\(15\\) matches give \\(15\\) wins, so the Kites have \\(15 − 12 = 3\\) wins.",
        "misconceptionId": "G7-OTHER:w4-A"
      },
      {
        "text": "\\(3\\) wins",
        "correct": true,
        "feedback": "Correct. Each match has one winner, so the wins add up to \\(15\\); the other teams have \\(5 + 4 + 2 + 1 + 0 = 12\\), so the Kites have \\(15 − 12 = 3\\) wins."
      },
      {
        "text": "\\(4\\) wins",
        "correct": false,
        "feedback": "Chose \\(4\\) wins. Left the Eagles' \\(1\\) win out of the sum (\\(5 + 4 + 2 + 0 = 11\\), and \\(15 − 11 = 4\\)); every shown team counts, \\(5 + 4 + 2 + 1 + 0 = 12\\), and \\(15 − 12 = 3\\) wins.",
        "misconceptionId": "G7-OTHER:w4-C"
      },
      {
        "text": "\\(18\\) wins",
        "correct": false,
        "feedback": "Chose \\(18\\) wins. Counted a win for both teams in every match (\\(30\\) wins in all, \\(30 − 12 = 18\\)); each match has one winner, so \\(15 − 12 = 3\\) wins.",
        "misconceptionId": "G7-OVERLAP:w4-D"
      }
    ],
    "retryHint": "Each match gives one win; find the total wins first.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:w4-A",
        "description": "Chose \\(12\\) wins",
        "rootCause": "Not Yet Grouped (Grade 7) — Added the wins that are shown \\((5 + 4 + 2 + 1 + 0 = 12)\\) and stopped; the \\(15\\) matches give \\(15\\) wins, so the Kites have \\(15 − 12 = 3\\) wins.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OTHER:w4-C",
        "description": "Chose \\(4\\) wins",
        "rootCause": "Not Yet Grouped (Grade 7) — Left the Eagles' \\(1\\) win out of the sum (\\(5 + 4 + 2 + 0 = 11\\), and \\(15 − 11 = 4\\)); every shown team counts, \\(5 + 4 + 2 + 1 + 0 = 12\\), and \\(15 − 12 = 3\\) wins.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OVERLAP:w4-D",
        "description": "Chose \\(18\\) wins",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Counted a win for both teams in every match (\\(30\\) wins in all, \\(30 − 12 = 18\\)); each match has one winner, so \\(15 − 12 = 3\\) wins.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "question": "Two of \\(8\\) pupils stand side by side for a photo. Swapping the two pupils gives a different photo. How many photos are possible? List: Asha, Binu, Chitra, Dev, Esha, Farid, Gopal, Hema",
    "options": [
      {
        "text": "\\(28\\) photos",
        "correct": false,
        "feedback": "Chose \\(28\\) photos. Counted each two pupils once \\((8 × 7 ÷ 2 = 28)\\); swapping them gives a different photo, so each pair gives \\(2\\) photos and \\(28 × 2 = 56\\) photos.",
        "misconceptionId": "G7-SWAP:w5-A"
      },
      {
        "text": "\\(64\\) photos",
        "correct": false,
        "feedback": "Chose \\(64\\) photos. Let the same pupil stand twice \\((8 × 8 = 64)\\); the second place needs one of the other \\(7\\) pupils, so \\(8 × 7 = 56\\) photos.",
        "misconceptionId": "G7-DOUBLE:w5-B"
      },
      {
        "text": "\\(56\\) photos",
        "correct": true,
        "feedback": "Correct. Any of the \\(8\\) pupils can stand on the left, and one of the other \\(7\\) pupils on the right, so \\(8 × 7 = 56\\) photos."
      },
      {
        "text": "\\(16\\) photos",
        "correct": false,
        "feedback": "Chose \\(16\\) photos. Added the \\(8\\) left-hand pupils and the \\(8\\) right-hand pupils \\((8 + 8 = 16)\\); each left-hand pupil goes with \\(7\\) others, so \\(8 × 7 = 56\\) photos.",
        "misconceptionId": "G7-PRODRULE:w5-D"
      }
    ],
    "retryHint": "Choose who stands on the left, then count who is left for the right.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SWAP:w5-A",
        "description": "Chose \\(28\\) photos",
        "rootCause": "Values Swapped (Order Confused) — Counted each two pupils once \\((8 × 7 ÷ 2 = 28)\\); swapping them gives a different photo, so each pair gives \\(2\\) photos and \\(28 × 2 = 56\\) photos.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G7-DOUBLE:w5-B",
        "description": "Chose \\(64\\) photos",
        "rootCause": "Number Counted Twice or Left Out — Let the same pupil stand twice \\((8 × 8 = 64)\\); the second place needs one of the other \\(7\\) pupils, so \\(8 × 7 = 56\\) photos.",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      },
      {
        "misconceptionId": "G7-PRODRULE:w5-D",
        "description": "Chose \\(16\\) photos",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(8\\) left-hand pupils and the \\(8\\) right-hand pupils \\((8 + 8 = 16)\\); each left-hand pupil goes with \\(7\\) others, so \\(8 × 7 = 56\\) photos.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "question": "A lunch box gets one fruit and one snack. Of the \\(5\\) fruits, \\(2\\) are citrus; of the \\(3\\) snacks, \\(1\\) is salty. A citrus fruit is never packed with the salty snack. How many different lunch boxes are possible? Choices: fruit \\(5\\), snack \\(3\\)",
    "options": [
      {
        "text": "\\(15\\) boxes",
        "correct": false,
        "feedback": "Chose \\(15\\) boxes. Multiplied \\(5 × 3\\) and ignored the rule; the \\(2\\) citrus fruits cannot go with the salty snack, so \\(15 − 2 = 13\\) boxes.",
        "misconceptionId": "G7-CONDITION:w6-A"
      },
      {
        "text": "\\(10\\) boxes",
        "correct": false,
        "feedback": "Chose \\(10\\) boxes. Took the salty snack away from every fruit \\((5 × 2 = 10)\\); only the \\(2\\) citrus fruits lose it, so \\(3 × 3 + 2 × 2 = 13\\) boxes.",
        "misconceptionId": "G7-INCOMPLETE:w6-B"
      },
      {
        "text": "\\(8\\) boxes",
        "correct": false,
        "feedback": "Chose \\(8\\) boxes. Added \\(5 + 3\\); each fruit goes with each allowed snack, so the counts multiply and the total is \\(13\\) boxes.",
        "misconceptionId": "G7-REPEATRULE:w6-C"
      },
      {
        "text": "\\(13\\) boxes",
        "correct": true,
        "feedback": "Correct. The \\(3\\) other fruits go with any of the \\(3\\) snacks, \\(3 × 3 = 9\\) boxes, and the \\(2\\) citrus fruits go with \\(2\\) snacks, \\(2 × 2 = 4\\) boxes; \\(9 + 4 = 13\\) boxes, and \\(5 × 3 − 2 = 13\\) checks it."
      }
    ],
    "retryHint": "Count the snacks allowed for each kind of fruit.",
    "backward": "No Stage 8 objective covers casework checked by a product; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONDITION:w6-A",
        "description": "Chose \\(15\\) boxes",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Multiplied \\(5 × 3\\) and ignored the rule; the \\(2\\) citrus fruits cannot go with the salty snack, so \\(15 − 2 = 13\\) boxes.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w6-B",
        "description": "Chose \\(10\\) boxes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the salty snack away from every fruit \\((5 × 2 = 10)\\); only the \\(2\\) citrus fruits lose it, so \\(3 × 3 + 2 × 2 = 13\\) boxes.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-REPEATRULE:w6-C",
        "description": "Chose \\(8\\) boxes",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Added \\(5 + 3\\); each fruit goes with each allowed snack, so the counts multiply and the total is \\(13\\) boxes.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "question": "Four books stand in a row. The maths book must stand first. How many arrangements are possible? List: maths, science, English, Hindi",
    "options": [
      {
        "text": "\\(6\\) arrangements",
        "correct": true,
        "feedback": "Correct. The maths book is fixed first, so the other \\(3\\) books fill the \\(3\\) places left: \\(3\\) choices, then \\(2\\), then \\(1\\), so \\(3 × 2 × 1 = 6\\) arrangements."
      },
      {
        "text": "\\(3\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(3\\) arrangements. Counted the \\(3\\) books left, not the ways to arrange them; the next place has \\(3\\) choices, then \\(2\\), then \\(1\\), so \\(3 × 2 × 1 = 6\\) arrangements.",
        "misconceptionId": "G7-COUNT:w7-B"
      },
      {
        "text": "\\(24\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(24\\) arrangements. Counted all \\(4\\) books in any order \\((4 × 3 × 2 × 1 = 24)\\) and ignored the rule; the maths book is fixed first, so the other \\(3\\) books give \\(3 × 2 × 1 = 6\\) arrangements.",
        "misconceptionId": "G7-CONDITION:w7-C"
      },
      {
        "text": "\\(12\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(12\\) arrangements. Counted \\(4\\) choices for the second place, as if the maths book could be used again \\((4 × 3 = 12)\\); the maths book has its place, so \\(3 × 2 × 1 = 6\\) arrangements.",
        "misconceptionId": "G7-REPEATRULE:w7-D"
      }
    ],
    "retryHint": "Put the maths book first, then count the ways to arrange the \\(3\\) books left.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:w7-B",
        "description": "Chose \\(3\\) arrangements",
        "rootCause": "Counting Off-By-One — Counted the \\(3\\) books left, not the ways to arrange them; the next place has \\(3\\) choices, then \\(2\\), then \\(1\\), so \\(3 × 2 × 1 = 6\\) arrangements.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-CONDITION:w7-C",
        "description": "Chose \\(24\\) arrangements",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted all \\(4\\) books in any order \\((4 × 3 × 2 × 1 = 24)\\) and ignored the rule; the maths book is fixed first, so the other \\(3\\) books give \\(3 × 2 × 1 = 6\\) arrangements.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G7-REPEATRULE:w7-D",
        "description": "Chose \\(12\\) arrangements",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Counted \\(4\\) choices for the second place, as if the maths book could be used again \\((4 × 3 = 12)\\); the maths book has its place, so \\(3 × 2 × 1 = 6\\) arrangements.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "question": "Meena spins a spinner with \\(4\\) equal sections numbered \\(1\\) to \\(4\\) and flips a coin. She wins with a head, with a \\(4\\), or with both. Find the probability that she wins.",
    "options": [
      {
        "text": "\\(\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\). Added the \\(4\\) outcomes with a head and the \\(2\\) outcomes with a \\(4\\) (\\(6\\) of \\(8\\)); H4 is in both counts and counts once, so \\(5\\) outcomes and \\(\\frac{5}{8}\\).",
        "misconceptionId": "G7-PRODRULE:w8-A"
      },
      {
        "text": "\\(\\frac{5}{8}\\)",
        "correct": true,
        "feedback": "Correct. The coin and the spinner give \\(2 × 4 = 8\\) outcomes. A head gives \\(4\\) outcomes and the \\(4\\) with a tail adds T4, so \\(4 + 1 = 5\\) outcomes and the probability is \\(\\frac{5}{8}\\)."
      },
      {
        "text": "\\(\\frac{1}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{8}\\). Found only the outcome that is both a head and a \\(4\\); she also wins with either one alone, which is \\(5\\) of the \\(8\\) outcomes, so \\(\\frac{5}{8}\\).",
        "misconceptionId": "G7-OVERLAP:w8-C"
      },
      {
        "text": "\\(\\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{8}\\). Counted the outcomes that are a tail and not a \\(4\\) (\\(3\\) of \\(8\\)); she wins on the other \\(5\\) outcomes, so \\(\\frac{5}{8}\\).",
        "misconceptionId": "G7-COUNT:w8-D"
      }
    ],
    "retryHint": "List the \\(8\\) outcomes and mark each one that wins.",
    "backward": "Chapter 12 probability from a list of equally likely outcomes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PRODRULE:w8-A",
        "description": "Chose \\(\\frac{3}{4}\\)",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(4\\) outcomes with a head and the \\(2\\) outcomes with a \\(4\\) (\\(6\\) of \\(8\\)); H4 is in both counts and counts once, so \\(5\\) outcomes and \\(\\frac{5}{8}\\).",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G7-OVERLAP:w8-C",
        "description": "Chose \\(\\frac{1}{8}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found only the outcome that is both a head and a \\(4\\); she also wins with either one alone, which is \\(5\\) of the \\(8\\) outcomes, so \\(\\frac{5}{8}\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-COUNT:w8-D",
        "description": "Chose \\(\\frac{3}{8}\\)",
        "rootCause": "Counting Off-By-One — Counted the outcomes that are a tail and not a \\(4\\) (\\(3\\) of \\(8\\)); she wins on the other \\(5\\) outcomes, so \\(\\frac{5}{8}\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Systematic listing and fence-post",
    "question": "Beads on a string repeat in the pattern shown, starting again after the last bead. Ravi strings beads until the 20th red bead is on. How many beads has he strung? List: blue, red, green, red, blue, red",
    "options": [
      {
        "text": "\\(36\\) pieces",
        "correct": false,
        "feedback": "Chose \\(36\\) pieces. Stopped after \\(6\\) whole blocks (\\(6 × 6 = 36\\) beads with \\(18\\) red); that is \\(2\\) red beads short of \\(20\\), so the string runs on to the second red of the next block.",
        "misconceptionId": "G7-REPEAT:d1-A"
      },
      {
        "text": "\\(40\\) pieces",
        "correct": true,
        "feedback": "Correct. One block has \\(3\\) red beads, and \\(20 = 6 × 3 + 2\\), so \\(6\\) whole blocks give \\(6 × 6 = 36\\) beads with \\(18\\) red. The \\(2\\) more red beads are the 2nd and 4th beads of the next block, so \\(4\\) more beads are strung; \\(36 + 4 = 40\\) pieces."
      },
      {
        "text": "\\(38\\) pieces",
        "correct": false,
        "feedback": "Chose \\(38\\) pieces. Added \\(2\\) beads for the \\(2\\) missing red beads; the blue and green beads between them are strung too, so the second red is the 4th bead and \\(36 + 4 = 40\\) pieces.",
        "misconceptionId": "G7-REPEAT:d1-C"
      },
      {
        "text": "\\(42\\) pieces",
        "correct": false,
        "feedback": "Chose \\(42\\) pieces. Strung \\(7\\) whole blocks \\((7 × 6 = 42)\\), but he stops at the 20th red, which is the 4th bead of the 7th block, so the last \\(2\\) beads are not strung.",
        "misconceptionId": "G7-PROBTOTAL:d1-D"
      }
    ],
    "backward": "No Stage 8 objective covers finding the kind of term at a given place in a repeating pattern; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REPEAT:d1-A",
        "description": "Chose \\(36\\) pieces",
        "rootCause": "Repeating Pattern Position Miscounted — Stopped after \\(6\\) whole blocks (\\(6 × 6 = 36\\) beads with \\(18\\) red); that is \\(2\\) red beads short of \\(20\\), so the string runs on to the second red of the next block.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G7-REPEAT:d1-C",
        "description": "Chose \\(38\\) pieces",
        "rootCause": "Repeating Pattern Position Miscounted — Added \\(2\\) beads for the \\(2\\) missing red beads; the blue and green beads between them are strung too, so the second red is the 4th bead and \\(36 + 4 = 40\\) pieces.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d1-D",
        "description": "Chose \\(42\\) pieces",
        "rootCause": "Probability Not Put Over All the Outcomes — Strung \\(7\\) whole blocks \\((7 × 6 = 42)\\), but he stops at the 20th red, which is the 4th bead of the 7th block, so the last \\(2\\) beads are not strung.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "question": "In a class of \\(40\\) pupils, \\(26\\) play carrom and \\(22\\) play chess, and at least \\(3\\) play neither. When as few as possible play both, how many play exactly one of the two games?",
    "options": [
      {
        "text": "\\(26\\) pupils",
        "correct": true,
        "feedback": "Correct. At least \\(3\\) pupils play neither, so at most \\(40 − 3 = 37\\) pupils play a game. The groups add to \\(26 + 22 = 48\\), so at least \\(48 − 37 = 11\\) pupils are counted twice and play both, and the least is reached with exactly \\(3\\) playing neither. Then \\(26 − 11 = 15\\) play only carrom and \\(22 − 11 = 11\\) play only chess, so \\(15 + 11 = 26\\) pupils play exactly one game."
      },
      {
        "text": "\\(11\\) pupils",
        "correct": false,
        "feedback": "Chose \\(11\\) pupils. Stopped at the least number who play both, \\(26 + 22 − 37 = 11\\); the question goes on to ask about the pupils who play exactly one game, and those are \\(26 − 11 = 15\\) and \\(22 − 11 = 11\\) pupils, \\(26\\) pupils in all.",
        "misconceptionId": "G7-COMPLEMENT:d2-B"
      },
      {
        "text": "\\(37\\) pupils",
        "correct": false,
        "feedback": "Chose \\(37\\) pupils. Gave the number who play at least one game; that includes the \\(11\\) who play both, and the pupils who play exactly one game are \\(37 − 11 = 26\\) pupils.",
        "misconceptionId": "G7-COMPLEMENT:d2-C"
      },
      {
        "text": "\\(32\\) pupils",
        "correct": false,
        "feedback": "Chose \\(32\\) pupils. Let every pupil play a game, so \\(26 + 22 − 40 = 8\\) play both and \\(26 + 22 − 2 × 8 = 32\\) play exactly one; at least \\(3\\) pupils play neither, so only \\(37\\) pupils play a game and fewer than \\(32\\) play exactly one.",
        "misconceptionId": "G7-COMPLEMENT:d2-D"
      }
    ],
    "backward": "No Stage 8 objective covers the least overlap of two groups; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPLEMENT:d2-B",
        "description": "Chose \\(11\\) pupils",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Stopped at the least number who play both, \\(26 + 22 − 37 = 11\\); the question goes on to ask about the pupils who play exactly one game, and those are \\(26 − 11 = 15\\) and \\(22 − 11 = 11\\) pupils, \\(26\\) pupils in all.",
        "remediation": "\"At least one\" = all − none. Count the ones to leave out, then take them from the total; do not give the left-out count as the answer."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:d2-C",
        "description": "Chose \\(37\\) pupils",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Gave the number who play at least one game; that includes the \\(11\\) who play both, and the pupils who play exactly one game are \\(37 − 11 = 26\\) pupils.",
        "remediation": "\"At least one\" = all − none. Count the ones to leave out, then take them from the total; do not give the left-out count as the answer."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:d2-D",
        "description": "Chose \\(32\\) pupils",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Let every pupil play a game, so \\(26 + 22 − 40 = 8\\) play both and \\(26 + 22 − 2 × 8 = 32\\) play exactly one; at least \\(3\\) pupils play neither, so only \\(37\\) pupils play a game and fewer than \\(32\\) play exactly one.",
        "remediation": "\"At least one\" = all − none. Count the ones to leave out, then take them from the total; do not give the left-out count as the answer."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "question": "A password is two different letters from the list, then an ending: a digit from \\(1\\) to \\(3\\) or one of \\(2\\) symbols. How many passwords are there? List: P, Q, R, S, T",
    "options": [
      {
        "text": "\\(125\\) passwords",
        "correct": false,
        "feedback": "Chose \\(125\\) passwords. Let the second letter match the first \\((5 × 5 × 5)\\); the second letter must differ, so it has \\(4\\) choices and the letters make \\(5 × 4 = 20\\) pairs, giving \\(20 × 5 = 100\\) passwords.",
        "misconceptionId": "G7-REPEATRULE:d3-A"
      },
      {
        "text": "\\(60\\) passwords",
        "correct": false,
        "feedback": "Chose \\(60\\) passwords. Counted only the endings that are digits \\((5 × 4 × 3)\\); the \\(2\\) symbols are endings too, so the ending has \\(3 + 2 = 5\\) choices and there are \\(20 × 5 = 100\\) passwords.",
        "misconceptionId": "G7-COUNT:d3-B"
      },
      {
        "text": "\\(120\\) passwords",
        "correct": false,
        "feedback": "Chose \\(120\\) passwords. Multiplied the digit choices by the symbol choices \\((5 × 4 × 3 × 2)\\); an ending is a digit or a symbol, not both, so the two kinds are added to give \\(5\\) endings.",
        "misconceptionId": "G7-CASEWORK:d3-C"
      },
      {
        "text": "\\(100\\) passwords",
        "correct": true,
        "feedback": "Correct. The first letter has \\(5\\) choices and the second, which must differ, has \\(4\\), so there are \\(5 × 4 = 20\\) letter pairs. The ending is a digit or a symbol, so it has \\(3 + 2 = 5\\) choices, and there are \\(20 × 5 = 100\\) passwords."
      }
    ],
    "backward": "No Stage 8 objective covers counting a code with a condition; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REPEATRULE:d3-A",
        "description": "Chose \\(125\\) passwords",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Let the second letter match the first \\((5 × 5 × 5)\\); the second letter must differ, so it has \\(4\\) choices and the letters make \\(5 × 4 = 20\\) pairs, giving \\(20 × 5 = 100\\) passwords.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G7-COUNT:d3-B",
        "description": "Chose \\(60\\) passwords",
        "rootCause": "Counting Off-By-One — Counted only the endings that are digits \\((5 × 4 × 3)\\); the \\(2\\) symbols are endings too, so the ending has \\(3 + 2 = 5\\) choices and there are \\(20 × 5 = 100\\) passwords.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-CASEWORK:d3-C",
        "description": "Chose \\(120\\) passwords",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Multiplied the digit choices by the symbol choices \\((5 × 4 × 3 × 2)\\); an ending is a digit or a symbol, not both, so the two kinds are added to give \\(5\\) endings.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Deduction",
    "question": "Four teams each play every other team once, with no draws. The Lions won all \\(3\\) of their matches and the Bulls beat the Tigers. Which record of wins is possible? Table: Columns won; Lions — \\(3\\)",
    "options": [
      {
        "text": "Tigers \\(2\\), Bulls \\(1\\) and Hawks \\(0\\) wins",
        "correct": false,
        "feedback": "Chose Tigers \\(2\\), Bulls \\(1\\) and Hawks \\(0\\) wins. The wins add up to \\(3\\), which is right, but the Tigers lost to the Lions and to the Bulls, so only their match with the Hawks is left and they cannot win \\(2\\).",
        "misconceptionId": "G7-INCOMPLETE:d4-A"
      },
      {
        "text": "Tigers \\(1\\), Bulls \\(2\\) and Hawks \\(1\\) wins",
        "correct": false,
        "feedback": "Chose Tigers \\(1\\), Bulls \\(2\\) and Hawks \\(1\\) wins. These three teams win \\(4\\) matches in all, but the Lions won \\(3\\) of the \\(6\\) matches, so only \\(3\\) matches are left to give wins to the other teams.",
        "misconceptionId": "G7-INCOMPLETE:d4-B"
      },
      {
        "text": "Tigers \\(1\\), Bulls \\(2\\) and Hawks \\(0\\) wins",
        "correct": true,
        "feedback": "Correct. The Lions' \\(3\\) wins use \\(3\\) of the \\(6\\) matches, so the other three teams share \\(3\\) wins; the Bulls lost to the Lions, so they win at most \\(2\\), and with the Tigers winning only against the Hawks the record \\(1\\), \\(2\\) and \\(0\\) fits."
      },
      {
        "text": "Tigers \\(0\\), Bulls \\(3\\) and Hawks \\(0\\) wins",
        "correct": false,
        "feedback": "Chose Tigers \\(0\\), Bulls \\(3\\) and Hawks \\(0\\) wins. The total of \\(3\\) fits, but the Bulls lost to the Lions, so they can win at most their other \\(2\\) matches, not \\(3\\).",
        "misconceptionId": "G7-ATLEAST:d4-D"
      }
    ],
    "backward": "No Stage 8 objective covers checking a record of wins against the matches played; new here; fw: Level 4 D10 uses the same kind of record.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d4-A",
        "description": "Chose Tigers \\(2\\), Bulls \\(1\\) and Hawks \\(0\\) wins",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The wins add up to \\(3\\), which is right, but the Tigers lost to the Lions and to the Bulls, so only their match with the Hawks is left and they cannot win \\(2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d4-B",
        "description": "Chose Tigers \\(1\\), Bulls \\(2\\) and Hawks \\(1\\) wins",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — These three teams win \\(4\\) matches in all, but the Lions won \\(3\\) of the \\(6\\) matches, so only \\(3\\) matches are left to give wins to the other teams.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-ATLEAST:d4-D",
        "description": "Chose Tigers \\(0\\), Bulls \\(3\\) and Hawks \\(0\\) wins",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — The total of \\(3\\) fits, but the Bulls lost to the Lions, so they can win at most their other \\(2\\) matches, not \\(3\\).",
        "remediation": "At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "question": "Five friends stand in a row. Asha and Binu must not stand next to each other. How many arrangements are possible? List: Asha, Binu, Chitra, Dev, Esha",
    "options": [
      {
        "text": "\\(48\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(48\\) arrangements. Counted the arrangements with Asha and Binu next to each other \\((24 × 2 = 48)\\); the question asks for those where they are not, so \\(120 − 48 = 72\\) arrangements.",
        "misconceptionId": "G7-WRONGQ:d5-A"
      },
      {
        "text": "\\(84\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(84\\) arrangements. Gave the block of Asha and Binu only \\(3\\) places in the row, so \\(3 × 6 × 2 = 36\\) arrangements with them together, and took \\(36\\) from \\(120\\); the block can start at \\(4\\) places, so \\(48\\) have them together and \\(120 − 48 = 72\\).",
        "misconceptionId": "G7-INCOMPLETE:d5-B"
      },
      {
        "text": "\\(72\\) arrangements",
        "correct": true,
        "feedback": "Correct. All \\(5\\) friends in a row give \\(5 × 4 × 3 × 2 × 1 = 120\\) arrangements. With Asha and Binu as one block, \\(4\\) things give \\(24\\) arrangements and the block has \\(2\\) orders, \\(24 × 2 = 48\\), so \\(120 − 48 = 72\\) arrangements."
      },
      {
        "text": "\\(96\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(96\\) arrangements. Took away only \\(24\\), the block in one order; Asha and Binu can stand in either order, so \\(48\\) arrangements have them together and \\(120 − 48 = 72\\) arrangements.",
        "misconceptionId": "G7-ORDERMATTERS:d5-D"
      }
    ],
    "backward": "No Stage 8 objective covers counting; new here; fw: Level 4 D5 asks for the first mistake in a working on not next to each other.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d5-A",
        "description": "Chose \\(48\\) arrangements",
        "rootCause": "Wrong Value Reported — Counted the arrangements with Asha and Binu next to each other \\((24 × 2 = 48)\\); the question asks for those where they are not, so \\(120 − 48 = 72\\) arrangements.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d5-B",
        "description": "Chose \\(84\\) arrangements",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave the block of Asha and Binu only \\(3\\) places in the row, so \\(3 × 6 × 2 = 36\\) arrangements with them together, and took \\(36\\) from \\(120\\); the block can start at \\(4\\) places, so \\(48\\) have them together and \\(120 − 48 = 72\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-ORDERMATTERS:d5-D",
        "description": "Chose \\(96\\) arrangements",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Took away only \\(24\\), the block in one order; Asha and Binu can stand in either order, so \\(48\\) arrangements have them together and \\(120 − 48 = 72\\) arrangements.",
        "remediation": "Read whether order matters. If AB and BA are the same, count each pair once (divide ordered counts by 2). If order matters, count both."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "question": "Five friends sit in a row of five seats and both clues must hold. How many different layouts are possible? List: Asha, Binu, Chitra, Dev, Esha Clues: \\(1\\)) Asha sits at one end of the row; \\(2\\)) Binu sits next to Chitra",
    "options": [
      {
        "text": "\\(24\\) layouts",
        "correct": true,
        "feedback": "Correct. Asha has \\(2\\) end seats. For each, Binu and Chitra stay together as a block that has \\(2\\) orders, and the block with Dev and Esha fill the other places in \\(3 × 2 × 1 = 6\\) ways, so \\(2 × 2 × 6 = 24\\) layouts."
      },
      {
        "text": "\\(32\\) layouts",
        "correct": false,
        "feedback": "Chose \\(32\\) layouts. Counted \\(4\\) places for Binu and Chitra to sit side by side in the \\(4\\) seats left; \\(4\\) seats have only \\(3\\) neighbouring pairs, so \\(2 × 3 × 2 × 2 = 24\\) layouts.",
        "misconceptionId": "G7-COUNT:d6-B"
      },
      {
        "text": "\\(48\\) layouts",
        "correct": false,
        "feedback": "Chose \\(48\\) layouts. Used only the first clue \\((2 × 4 × 3 × 2 × 1 = 48)\\); Binu must also sit next to Chitra, which rules out many of those layouts.",
        "misconceptionId": "G7-CLUEREV:d6-C"
      },
      {
        "text": "\\(120\\) layouts",
        "correct": false,
        "feedback": "Chose \\(120\\) layouts. Counted every row of the \\(5\\) friends \\((5 × 4 × 3 × 2 × 1 = 120)\\) and used neither clue; both clues cut the layouts down to \\(24\\).",
        "misconceptionId": "G7-OVERLAP:d6-D"
      }
    ],
    "backward": "No Stage 8 objective covers an arrangement with two conditions; new here; fw: Level 4 D18 uses the same casework on the first piece.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d6-B",
        "description": "Chose \\(32\\) layouts",
        "rootCause": "Counting Off-By-One — Counted \\(4\\) places for Binu and Chitra to sit side by side in the \\(4\\) seats left; \\(4\\) seats have only \\(3\\) neighbouring pairs, so \\(2 × 3 × 2 × 2 = 24\\) layouts.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-CLUEREV:d6-C",
        "description": "Chose \\(48\\) layouts",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Used only the first clue \\((2 × 4 × 3 × 2 × 1 = 48)\\); Binu must also sit next to Chitra, which rules out many of those layouts.",
        "remediation": "Use every clue, and read each comparison the right way round: \"A before B\" puts A first. Check the final answer against each clue."
      },
      {
        "misconceptionId": "G7-OVERLAP:d6-D",
        "description": "Chose \\(120\\) layouts",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Counted every row of the \\(5\\) friends \\((5 × 4 × 3 × 2 × 1 = 120)\\) and used neither clue; both clues cut the layouts down to \\(24\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Systematic listing and fence-post",
    "question": "A \\(60\\) m wall has a post at each end and one every \\(4\\) m. A lamp is fixed on every third post, starting with the first. How many posts have no lamp?",
    "options": [
      {
        "text": "\\(6\\) posts",
        "correct": false,
        "feedback": "Chose \\(6\\) posts. Counted the posts that hold a lamp; the question asks for the posts without one, so \\(16 − 6 = 10\\) posts.",
        "misconceptionId": "G7-WRONGQ:d7-A"
      },
      {
        "text": "\\(10\\) posts",
        "correct": true,
        "feedback": "Correct. The wall has \\(60 ÷ 4 = 15\\) gaps and so \\(15 + 1 = 16\\) posts. The lamps go on posts \\(1\\), \\(4\\), \\(7\\), \\(10\\), \\(13\\) and \\(16\\), which is \\(6\\) posts, so \\(16 − 6 = 10\\) posts have no lamp."
      },
      {
        "text": "\\(9\\) posts",
        "correct": false,
        "feedback": "Chose \\(9\\) posts. Took the \\(15\\) gaps as the number of posts, so \\(15 − 6 = 9\\); there is one more post than gaps, \\(16\\) posts in all, and \\(16 − 6 = 10\\) posts have no lamp.",
        "misconceptionId": "G7-RULE:d7-C"
      },
      {
        "text": "\\(11\\) posts",
        "correct": false,
        "feedback": "Chose \\(11\\) posts. Counted \\(15 ÷ 3 = 5\\) lamps and forgot that the first post has one too; there are \\(6\\) lamps, so \\(16 − 6 = 10\\) posts have no lamp.",
        "misconceptionId": "G7-COUNT:d7-D"
      }
    ],
    "backward": "No Stage 8 objective covers counting posts and gaps along a line; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d7-A",
        "description": "Chose \\(6\\) posts",
        "rootCause": "Wrong Value Reported — Counted the posts that hold a lamp; the question asks for the posts without one, so \\(16 − 6 = 10\\) posts.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-RULE:d7-C",
        "description": "Chose \\(9\\) posts",
        "rootCause": "Sequence Rule Misread — Took the \\(15\\) gaps as the number of posts, so \\(15 − 6 = 9\\); there is one more post than gaps, \\(16\\) posts in all, and \\(16 − 6 = 10\\) posts have no lamp.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G7-COUNT:d7-D",
        "description": "Chose \\(11\\) posts",
        "rootCause": "Counting Off-By-One — Counted \\(15 ÷ 3 = 5\\) lamps and forgot that the first post has one too; there are \\(6\\) lamps, so \\(16 − 6 = 10\\) posts have no lamp.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "question": "Tara pays exactly ₹\\(83\\) using ₹\\(5\\), ₹\\(12\\) and ₹\\(14\\) stamps, with at least one stamp of each kind. What is the fewest stamps she can use?",
    "options": [
      {
        "text": "\\(8\\) stamps",
        "correct": false,
        "feedback": "Chose \\(8\\) stamps. Took as many ₹\\(14\\) stamps as fit, four \\((\\)₹\\(56)\\), and paid the other ₹\\(27\\) with three ₹\\(5\\) stamps and one ₹\\(12\\) stamp \\((4 + 3 + 1 = 8)\\); that is a payment but not the fewest, since one ₹\\(5\\) stamp with three ₹\\(12\\) and three ₹\\(14\\) stamps needs only \\(1 + 3 + 3 = 7\\) stamps.",
        "misconceptionId": "G7-PATHS:d8-A"
      },
      {
        "text": "\\(6\\) stamps",
        "correct": false,
        "feedback": "Chose \\(6\\) stamps. Divided ₹\\(83\\) by the biggest stamp, ₹\\(14\\), and rounded up to \\(6\\); the stamps must add to exactly ₹\\(83\\) with one of each kind, and no \\(6\\) stamps do, so the fewest is \\(1 + 3 + 3 = 7\\) stamps.",
        "misconceptionId": "G7-ATLEAST:d8-B"
      },
      {
        "text": "\\(12\\) stamps",
        "correct": false,
        "feedback": "Chose \\(12\\) stamps. Used the case with the most ₹\\(5\\) stamps, nine of them, with two ₹\\(12\\) and one ₹\\(14\\) stamp \\((9 + 2 + 1 = 12)\\); the question asks for the fewest, which comes from one ₹\\(5\\) stamp, \\(1 + 3 + 3 = 7\\) stamps.",
        "misconceptionId": "G7-WRONGQ:d8-C"
      },
      {
        "text": "\\(7\\) stamps",
        "correct": true,
        "feedback": "Correct. The ₹\\(12\\) and ₹\\(14\\) stamps pay only even amounts and ₹\\(83\\) is odd, so the number of ₹\\(5\\) stamps is odd. Split by that number. One ₹\\(5\\) stamp leaves ₹\\(78\\), which is three ₹\\(12\\) and three ₹\\(14\\) stamps, so \\(1 + 3 + 3 = 7\\) stamps. Three ₹\\(5\\) stamps leave ₹\\(68\\), which is one ₹\\(12\\) and four ₹\\(14\\) stamps, so \\(3 + 1 + 4 = 8\\) stamps. Five or more ₹\\(5\\) stamps give either no payment or at least \\(12\\) stamps, so the fewest is \\(7\\) stamps."
      }
    ],
    "backward": "Chapter 1 multiples and the totals that stamps can make.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PATHS:d8-A",
        "description": "Chose \\(8\\) stamps",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Took as many ₹\\(14\\) stamps as fit, four \\((\\)₹\\(56)\\), and paid the other ₹\\(27\\) with three ₹\\(5\\) stamps and one ₹\\(12\\) stamp \\((4 + 3 + 1 = 8)\\); that is a payment but not the fewest, since one ₹\\(5\\) stamp with three ₹\\(12\\) and three ₹\\(14\\) stamps needs only \\(1 + 3 + 3 = 7\\) stamps.",
        "remediation": "List paths systematically: count every path, subtract those through a blocked point, and add back any path removed twice. For shortest routes, total every route."
      },
      {
        "misconceptionId": "G7-ATLEAST:d8-B",
        "description": "Chose \\(6\\) stamps",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Divided ₹\\(83\\) by the biggest stamp, ₹\\(14\\), and rounded up to \\(6\\); the stamps must add to exactly ₹\\(83\\) with one of each kind, and no \\(6\\) stamps do, so the fewest is \\(1 + 3 + 3 = 7\\) stamps.",
        "remediation": "At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other."
      },
      {
        "misconceptionId": "G7-WRONGQ:d8-C",
        "description": "Chose \\(12\\) stamps",
        "rootCause": "Wrong Value Reported — Used the case with the most ₹\\(5\\) stamps, nine of them, with two ₹\\(12\\) and one ₹\\(14\\) stamp \\((9 + 2 + 1 = 12)\\); the question asks for the fewest, which comes from one ₹\\(5\\) stamp, \\(1 + 3 + 3 = 7\\) stamps.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "question": "A pupil picks a drink, then one of its snacks, then a small or large cup. Which line is the first mistake, whether or not the lines after it follow from it? Table: Columns snacks; tea — \\(4\\); coffee — \\(3\\); lemon juice — \\(2\\); mango juice — \\(2\\) Step 1: tea and coffee give \\(4 + 3 = 7\\) pairs Step 2: the two juices give \\(2 + 2 = 4\\) pairs Step 3: \\(7 × 4 = 28\\) pairs Step 4: \\(28 × 2 = 56\\) ways",
    "options": [
      {
        "text": "Step 1: tea and coffee give \\(4 + 3 = 7\\) pairs",
        "correct": false,
        "feedback": "Chose Step 1: tea and coffee give \\(4 + 3 = 7\\) pairs. Tea goes with \\(4\\) snacks and coffee with \\(3\\), and a pair uses only one of the two drinks, so the pairs are added, \\(4 + 3 = 7\\), and this line is right.",
        "misconceptionId": "G7-INCOMPLETE:d9-A"
      },
      {
        "text": "No step is wrong: \\(28 × 2 = 56\\)",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(28 × 2 = 56\\). Step 3 multiplies the \\(7\\) and \\(4\\) pairs, but they belong to different drinks and are alternatives, so they are added to give \\(11\\) pairs; the working should end \\(11 × 2 = 22\\) ways.",
        "misconceptionId": "G7-STEP:d9-B"
      },
      {
        "text": "Step 4: \\(28 × 2 = 56\\) ways",
        "correct": false,
        "feedback": "Chose Step 4: \\(28 × 2 = 56\\) ways. The cup size does not depend on the drink, so a count of pairs is multiplied by the \\(2\\) cups, and \\(28 × 2 = 56\\) is a correct use of the number before it; the fault lies in an earlier line.",
        "misconceptionId": "G7-PAIRS:d9-C"
      },
      {
        "text": "Step 3: \\(7 × 4 = 28\\) pairs",
        "correct": true,
        "feedback": "Correct. A pair uses tea or coffee or one of the juices, never two drinks at once, so the \\(7\\) pairs of tea and coffee and the \\(4\\) pairs of the juices are added to give \\(7 + 4 = 11\\) pairs. Multiplying them to get \\(28\\) pairs is the first mistake."
      }
    ],
    "backward": "No Stage 8 objective covers finding the first wrong step in a count; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d9-A",
        "description": "Chose Step 1: tea and coffee give \\(4 + 3 = 7\\) pairs",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tea goes with \\(4\\) snacks and coffee with \\(3\\), and a pair uses only one of the two drinks, so the pairs are added, \\(4 + 3 = 7\\), and this line is right.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-STEP:d9-B",
        "description": "Chose No step is wrong: \\(28 × 2 = 56\\)",
        "rootCause": "Error Location Misidentified — Step 3 multiplies the \\(7\\) and \\(4\\) pairs, but they belong to different drinks and are alternatives, so they are added to give \\(11\\) pairs; the working should end \\(11 × 2 = 22\\) ways.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-PAIRS:d9-C",
        "description": "Chose Step 4: \\(28 × 2 = 56\\) ways",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — The cup size does not depend on the drink, so a count of pairs is multiplied by the \\(2\\) cups, and \\(28 × 2 = 56\\) is a correct use of the number before it; the fault lies in an earlier line.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Deduction",
    "question": "Dev added \\(5\\) stickers to his pile, doubled it, then gave \\(6\\) away. He then had between \\(25\\) and \\(29\\) stickers, which \\(4\\) pupils shared equally with none left. How many stickers did he start with?",
    "options": [
      {
        "text": "\\(9\\) stickers",
        "correct": false,
        "feedback": "Chose \\(9\\) stickers. Forgot to put the \\(6\\) given away back: \\(28 ÷ 2 = 14\\), and \\(14 − 5 = 9\\); the \\(6\\) were taken after the doubling, so they must be added to \\(28\\) first.",
        "misconceptionId": "G7-WORKBACK:d10-A"
      },
      {
        "text": "\\(11\\) stickers",
        "correct": false,
        "feedback": "Chose \\(11\\) stickers. Used \\(26\\) as the number he had left because it is even, but \\(4\\) pupils cannot share \\(26\\) equally with none left; the only number from \\(25\\) to \\(29\\) in the \\(4\\) times table is \\(28\\).",
        "misconceptionId": "G7-COMPLEMENT:d10-B"
      },
      {
        "text": "\\(12\\) stickers",
        "correct": true,
        "feedback": "Correct. \\(4\\) pupils share equally with none left, so he had a multiple of \\(4\\) from \\(25\\) to \\(29\\), which is \\(28\\); before giving \\(6\\) away he had \\(34\\), before doubling \\(17\\), and before adding \\(5\\) he had \\(12\\)."
      },
      {
        "text": "\\(17\\) stickers",
        "correct": false,
        "feedback": "Chose \\(17\\) stickers. Undid the gift and the doubling (\\(28 + 6 = 34\\), \\(34 ÷ 2 = 17\\)) but stopped there; the \\(5\\) added at the start still have to be taken off.",
        "misconceptionId": "G7-WORKBACK:d10-D"
      }
    ],
    "backward": "Chapter 5 undoing steps in an equation, here undoing the steps of a story.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORKBACK:d10-A",
        "description": "Chose \\(9\\) stickers",
        "rootCause": "Inverse Operation Not Used When Working Back — Forgot to put the \\(6\\) given away back: \\(28 ÷ 2 = 14\\), and \\(14 − 5 = 9\\); the \\(6\\) were taken after the doubling, so they must be added to \\(28\\) first.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:d10-B",
        "description": "Chose \\(11\\) stickers",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Used \\(26\\) as the number he had left because it is even, but \\(4\\) pupils cannot share \\(26\\) equally with none left; the only number from \\(25\\) to \\(29\\) in the \\(4\\) times table is \\(28\\).",
        "remediation": "\"At least one\" = all − none. Count the ones to leave out, then take them from the total; do not give the left-out count as the answer."
      },
      {
        "misconceptionId": "G7-WORKBACK:d10-D",
        "description": "Chose \\(17\\) stickers",
        "rootCause": "Inverse Operation Not Used When Working Back — Undid the gift and the doubling (\\(28 + 6 = 34\\), \\(34 ÷ 2 = 17\\)) but stopped there; the \\(5\\) added at the start still have to be taken off.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "question": "Guests at a party shook hands once with each other, except Binu and Chitra, who did not, making \\(9\\) handshakes. Then \\(2\\) more guests came and the same rule held. How many handshakes are there in all now?",
    "options": [
      {
        "text": "\\(20\\) handshakes",
        "correct": true,
        "feedback": "Correct. Try \\(5\\) guests: \\(4 + 3 + 2 + 1 = 10\\) pairs, and \\(10 − 1 = 9\\) handshakes, so the party began with \\(5\\) guests. With \\(2\\) more there are \\(7\\) guests: \\(6 + 5 + 4 + 3 + 2 + 1 = 21\\) pairs, and without the Binu and Chitra handshake \\(21 − 1 = 20\\) handshakes."
      },
      {
        "text": "\\(14\\) handshakes",
        "correct": false,
        "feedback": "Chose \\(14\\) handshakes. Added only \\(1\\) guest (\\(6\\) guests, \\(15 − 1 = 14\\)); \\(2\\) more guests came, so there are \\(7\\) guests and \\(21 − 1 = 20\\) handshakes.",
        "misconceptionId": "G7-INCOMPLETE:d11-B"
      },
      {
        "text": "\\(21\\) handshakes",
        "correct": false,
        "feedback": "Chose \\(21\\) handshakes. Counted every pair of the \\(7\\) guests \\((6 + 5 + 4 + 3 + 2 + 1 = 21)\\) and forgot that Binu and Chitra do not shake hands; \\(1\\) handshake is missing, so \\(20\\) handshakes.",
        "misconceptionId": "G7-COUNT:d11-C"
      },
      {
        "text": "\\(11\\) handshakes",
        "correct": false,
        "feedback": "Chose \\(11\\) handshakes. Added the \\(2\\) new guests to the \\(9\\) handshakes \\((9 + 2 = 11)\\); each new guest shakes hands with every other guest, so find the group first: \\(7\\) guests give \\(20\\) handshakes.",
        "misconceptionId": "G7-PRODRULE:d11-D"
      }
    ],
    "backward": "Chapter 12 listing outcomes in an organised way.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d11-B",
        "description": "Chose \\(14\\) handshakes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only \\(1\\) guest (\\(6\\) guests, \\(15 − 1 = 14\\)); \\(2\\) more guests came, so there are \\(7\\) guests and \\(21 − 1 = 20\\) handshakes.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-COUNT:d11-C",
        "description": "Chose \\(21\\) handshakes",
        "rootCause": "Counting Off-By-One — Counted every pair of the \\(7\\) guests \\((6 + 5 + 4 + 3 + 2 + 1 = 21)\\) and forgot that Binu and Chitra do not shake hands; \\(1\\) handshake is missing, so \\(20\\) handshakes.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-PRODRULE:d11-D",
        "description": "Chose \\(11\\) handshakes",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(2\\) new guests to the \\(9\\) handshakes \\((9 + 2 = 11)\\); each new guest shakes hands with every other guest, so find the group first: \\(7\\) guests give \\(20\\) handshakes.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "question": "A hostel has some rooms. Use the clues to find the least number of rooms that have both a fan and a heater. Clues: \\(1\\)) \\(18\\) rooms have a fan; \\(2\\)) \\(14\\) rooms have a heater; \\(3\\)) The fan rooms are \\(3\\) more than half of all rooms",
    "options": [
      {
        "text": "\\(14\\) rooms",
        "correct": false,
        "feedback": "Chose \\(14\\) rooms. Gave the greatest overlap, with every heater room also having a fan; the question asks for the least, which depends on the total of \\(30\\) rooms.",
        "misconceptionId": "G7-WRONGQ:d12-A"
      },
      {
        "text": "\\(2\\) rooms",
        "correct": true,
        "feedback": "Correct. Half of all rooms is \\(18 − 3 = 15\\), so there are \\(30\\) rooms. The fan and heater rooms add up to \\(18 + 14 = 32\\), which is \\(2\\) more than the \\(30\\) rooms, so at least \\(2\\) rooms have both."
      },
      {
        "text": "\\(12\\) rooms",
        "correct": false,
        "feedback": "Chose \\(12\\) rooms. Took the rooms without a fan \\((30 − 18 = 12)\\); the least overlap is found by fitting \\(18 + 14 = 32\\) room features into \\(30\\) rooms, which leaves \\(2\\) rooms with both.",
        "misconceptionId": "G7-BOUNDS:d12-C"
      },
      {
        "text": "\\(11\\) rooms",
        "correct": false,
        "feedback": "Chose \\(11\\) rooms. Read clue \\(3\\) as the total being \\(3\\) more than the fan rooms (\\(21\\) rooms); half of all rooms is \\(18 − 3 = 15\\), so there are \\(30\\) rooms and at least \\(18 + 14 − 30 = 2\\) have both.",
        "misconceptionId": "G7-OVERLAP:d12-D"
      }
    ],
    "backward": "No Stage 8 objective covers the least overlap with a fixed total; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d12-A",
        "description": "Chose \\(14\\) rooms",
        "rootCause": "Wrong Value Reported — Gave the greatest overlap, with every heater room also having a fan; the question asks for the least, which depends on the total of \\(30\\) rooms.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-BOUNDS:d12-C",
        "description": "Chose \\(12\\) rooms",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Took the rooms without a fan \\((30 − 18 = 12)\\); the least overlap is found by fitting \\(18 + 14 = 32\\) room features into \\(30\\) rooms, which leaves \\(2\\) rooms with both.",
        "remediation": "Least overlap: the two totals added minus the whole group (or 0). Greatest overlap: the smaller group, unless another condition caps it."
      },
      {
        "misconceptionId": "G7-OVERLAP:d12-D",
        "description": "Chose \\(11\\) rooms",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Read clue \\(3\\) as the total being \\(3\\) more than the fan rooms (\\(21\\) rooms); half of all rooms is \\(18 − 3 = 15\\), so there are \\(30\\) rooms and at least \\(18 + 14 − 30 = 2\\) have both.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Systematic listing and fence-post",
    "question": "Rani lists entries with a first number from \\(1\\), \\(2\\), \\(3\\) and a second from \\(1\\), \\(2\\), \\(3\\), \\(4\\), the two numbers different. Which line is the first mistake: the first line that is wrong, whether or not later lines follow? Step 1: \\(3 × 4 = 12\\) entries in all Step 2: \\(4\\) entries have two equal numbers Step 3: \\(12 − 4 = 8\\) entries",
    "options": [
      {
        "text": "Step 1: \\(3 × 4 = 12\\) entries in all",
        "correct": false,
        "feedback": "Chose Step 1: \\(3 × 4 = 12\\) entries in all. Thought the entries should be \\(3 + 4 = 7\\); each first number goes with each second number, so \\(3 × 4 = 12\\) is right.",
        "misconceptionId": "G7-STEP:d13-A"
      },
      {
        "text": "Step 3: \\(12 − 4 = 8\\) entries",
        "correct": false,
        "feedback": "Chose Step 3: \\(12 − 4 = 8\\) entries. Thought the subtraction was where the working slipped; \\(12 − 4\\) does equal \\(8\\), so this line is right for the \\(4\\) the working carries, and the slip came one line earlier.",
        "misconceptionId": "G7-LINEJUDGE:d13-B"
      },
      {
        "text": "Step 2: \\(4\\) entries have two equal numbers",
        "correct": true,
        "feedback": "Correct. The second set has \\(4\\) numbers, but an entry with two equal numbers needs a number from both sets, and only \\(1\\), \\(2\\) and \\(3\\) are in both, so \\(11\\), \\(22\\) and \\(33\\) are the \\(3\\) equal entries and Step 2 should say \\(3\\), not \\(4\\); the right count is \\(12 − 3 = 9\\) entries."
      },
      {
        "text": "No step is wrong: \\(12 − 4 = 8\\) entries",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(12 − 4 = 8\\) entries. Thought the \\(4\\) equal entries were right because the second set has \\(4\\) numbers; \\(4\\) is not in the first set, so \\(44\\) is not an entry and Step 2 is the wrong line.",
        "misconceptionId": "G7-STEP:d13-D"
      }
    ],
    "backward": "No Stage 8 objective covers checking a counting working line by line; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d13-A",
        "description": "Chose Step 1: \\(3 × 4 = 12\\) entries in all",
        "rootCause": "Error Location Misidentified — Thought the entries should be \\(3 + 4 = 7\\); each first number goes with each second number, so \\(3 × 4 = 12\\) is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-LINEJUDGE:d13-B",
        "description": "Chose Step 3: \\(12 − 4 = 8\\) entries",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Thought the subtraction was where the working slipped; \\(12 − 4\\) does equal \\(8\\), so this line is right for the \\(4\\) the working carries, and the slip came one line earlier.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G7-STEP:d13-D",
        "description": "Chose No step is wrong: \\(12 − 4 = 8\\) entries",
        "rootCause": "Error Location Misidentified — Thought the \\(4\\) equal entries were right because the second set has \\(4\\) numbers; \\(4\\) is not in the first set, so \\(44\\) is not an entry and Step 2 is the wrong line.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "question": "Every triangle with its three corners at three of the \\(8\\) corners of a cube is considered. How many have at least one side along an edge of the cube?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"54 54 58.44499999999999 62.443\" width=\"175\" height=\"187\" role=\"img\" aria-label=\"A solid with square faces of one size, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with square faces of one size, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<line class=\"edge-hidden\" x1=\"77\" y1=\"90.814\" x2=\"106.445\" y2=\"97.999\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"77\" y1=\"90.814\" x2=\"60\" y2=\"103.258\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"77\" y1=\"90.814\" x2=\"77\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"106.445\" y1=\"97.999\" x2=\"89.445\" y2=\"110.443\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"106.445\" y1=\"97.999\" x2=\"106.445\" y2=\"67.185\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"89.445\" y1=\"110.443\" x2=\"60\" y2=\"103.258\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"89.445\" y1=\"110.443\" x2=\"89.445\" y2=\"79.628\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"103.258\" x2=\"60\" y2=\"72.444\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"77\" y1=\"60\" x2=\"106.445\" y2=\"67.185\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"77\" y1=\"60\" x2=\"60\" y2=\"72.444\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"106.445\" y1=\"67.185\" x2=\"89.445\" y2=\"79.628\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"89.445\" y1=\"79.628\" x2=\"60\" y2=\"72.444\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(40\\) triangles",
        "correct": false,
        "feedback": "Chose \\(40\\) triangles. Took the \\(8\\) triangles that have no side along an edge away from the \\(56\\) twice \\((56 − 8 − 8)\\); they go only once, so \\(56 − 8 = 48\\) triangles.",
        "misconceptionId": "G7-INCOMPLETE:d14-A"
      },
      {
        "text": "\\(48\\) triangles",
        "correct": true,
        "feedback": "Correct. Choosing \\(3\\) of the \\(8\\) corners, not in order, gives \\(8 × 7 × 6 ÷ 6 = 56\\) triangles. A triangle with no side along an edge has three face diagonals as its sides, and each corner gives exactly one, by joining its \\(3\\) neighbours, so \\(8\\) triangles have none and \\(56 − 8 = 48\\) triangles have at least one."
      },
      {
        "text": "\\(56\\) triangles",
        "correct": false,
        "feedback": "Chose \\(56\\) triangles. Counted every way to choose \\(3\\) of the \\(8\\) corners and took none away; the triangles whose three sides are all face diagonals have no side along an edge, so \\(56 − 8 = 48\\) triangles.",
        "misconceptionId": "G7-COMPLEMENT:d14-C"
      },
      {
        "text": "\\(24\\) triangles",
        "correct": false,
        "feedback": "Chose \\(24\\) triangles. Counted only the triangles that lie on a face (\\(4\\) on each of \\(6\\) faces); a triangle that cuts through the cube, with one edge, one face diagonal and one long diagonal, also has a side along an edge, so \\(56 − 8 = 48\\) triangles.",
        "misconceptionId": "G7-COUNT:d14-D"
      }
    ],
    "backward": "Chapter 8 the cube and its edges, faces and corners; fw: Level 4 D8 uses the corners of a cube again.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d14-A",
        "description": "Chose \\(40\\) triangles",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the \\(8\\) triangles that have no side along an edge away from the \\(56\\) twice \\((56 − 8 − 8)\\); they go only once, so \\(56 − 8 = 48\\) triangles.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:d14-C",
        "description": "Chose \\(56\\) triangles",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Counted every way to choose \\(3\\) of the \\(8\\) corners and took none away; the triangles whose three sides are all face diagonals have no side along an edge, so \\(56 − 8 = 48\\) triangles.",
        "remediation": "\"At least one\" = all − none. Count the ones to leave out, then take them from the total; do not give the left-out count as the answer."
      },
      {
        "misconceptionId": "G7-COUNT:d14-D",
        "description": "Chose \\(24\\) triangles",
        "rootCause": "Counting Off-By-One — Counted only the triangles that lie on a face (\\(4\\) on each of \\(6\\) faces); a triangle that cuts through the cube, with one edge, one face diagonal and one long diagonal, also has a side along an edge, so \\(56 − 8 = 48\\) triangles.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "question": "A code has a digit from \\(1\\) to \\(5\\), then a digit from \\(1\\) to \\(3\\) that differs from the first digit, then a letter from A, B, C. How many ways can the code be made?",
    "options": [
      {
        "text": "\\(36\\) ways",
        "correct": true,
        "feedback": "Correct. A first digit of \\(1\\), \\(2\\) or \\(3\\) leaves \\(2\\) second digits: \\(3 × 2 = 6\\). A first digit of \\(4\\) or \\(5\\) leaves all \\(3\\) second digits: \\(2 × 3 = 6\\). That is \\(6 + 6 = 12\\) pairs of digits, and each goes with each of the \\(3\\) letters, so there are \\(12 × 3 = 36\\) ways."
      },
      {
        "text": "\\(45\\) ways",
        "correct": false,
        "feedback": "Chose \\(45\\) ways. Let the second digit be any of \\(1\\) to \\(3\\) for every first digit \\((5 × 3 × 3)\\); a second digit that matches the first is not allowed, so the number of choices depends on the first digit and the cases are counted separately.",
        "misconceptionId": "G7-REPEATRULE:d15-B"
      },
      {
        "text": "\\(30\\) ways",
        "correct": false,
        "feedback": "Chose \\(30\\) ways. Took one second digit away for every first digit \\((5 × 2 × 3)\\); a first digit of \\(4\\) or \\(5\\) is not one of \\(1\\) to \\(3\\), so it takes none away and the cases are counted separately.",
        "misconceptionId": "G7-CASEWORK:d15-C"
      },
      {
        "text": "\\(12\\) ways",
        "correct": false,
        "feedback": "Chose \\(12\\) ways. Counted the pairs of digits correctly \\((6 + 6 = 12)\\) but left out the letter; each pair goes with each of the \\(3\\) letters, so there are \\(12 × 3 = 36\\) ways.",
        "misconceptionId": "G7-COUNT:d15-D"
      }
    ],
    "backward": "No Stage 8 objective covers counting a stage that depends on the first by cases; new here; fw: Level 4 D9 counts a digit code by cases.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REPEATRULE:d15-B",
        "description": "Chose \\(45\\) ways",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Let the second digit be any of \\(1\\) to \\(3\\) for every first digit \\((5 × 3 × 3)\\); a second digit that matches the first is not allowed, so the number of choices depends on the first digit and the cases are counted separately.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G7-CASEWORK:d15-C",
        "description": "Chose \\(30\\) ways",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Took one second digit away for every first digit \\((5 × 2 × 3)\\); a first digit of \\(4\\) or \\(5\\) is not one of \\(1\\) to \\(3\\), so it takes none away and the cases are counted separately.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G7-COUNT:d15-D",
        "description": "Chose \\(12\\) ways",
        "rootCause": "Counting Off-By-One — Counted the pairs of digits correctly \\((6 + 6 = 12)\\) but left out the letter; each pair goes with each of the \\(3\\) letters, so there are \\(12 × 3 = 36\\) ways.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Deduction",
    "question": "Two rules: if a player scored \\(20\\) points, she reached the final; if a player reached the final, she wore a blue shirt. Zoya did not wear a blue shirt. Which statement must be true?",
    "options": [
      {
        "text": "Zoya did not score \\(20\\) points, but she reached the final",
        "correct": false,
        "feedback": "Chose Zoya did not score \\(20\\) points, but she reached the final. Treated the missing blue shirt as telling nothing about the final; a player who reached the final wore blue, so Zoya cannot have reached it.",
        "misconceptionId": "G7-OTHER:d16-A"
      },
      {
        "text": "Zoya reached the final and scored \\(20\\) points",
        "correct": false,
        "feedback": "Chose Zoya reached the final and scored \\(20\\) points. Ran both rules forwards from the \\(20\\) points as if they described Zoya; her shirt is not blue, so neither can be true.",
        "misconceptionId": "G7-OVERLAP:d16-B"
      },
      {
        "text": "Zoya did not reach the final, but she scored \\(20\\) points",
        "correct": false,
        "feedback": "Chose Zoya did not reach the final, but she scored \\(20\\) points. Used only the second rule backwards and ignored the first; scoring \\(20\\) points would have put her in the final, which she did not reach.",
        "misconceptionId": "G7-CONDITION:d16-C"
      },
      {
        "text": "Zoya did not reach the final and did not score \\(20\\) points",
        "correct": true,
        "feedback": "Correct. Reaching the final would mean a blue shirt, so Zoya did not reach it; scoring \\(20\\) points would mean reaching the final, so she did not score \\(20\\) points either."
      }
    ],
    "backward": "No Stage 8 objective covers saying an if-then rule in another way; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d16-A",
        "description": "Chose Zoya did not score \\(20\\) points, but she reached the final",
        "rootCause": "Not Yet Grouped (Grade 7) — Treated the missing blue shirt as telling nothing about the final; a player who reached the final wore blue, so Zoya cannot have reached it.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OVERLAP:d16-B",
        "description": "Chose Zoya reached the final and scored \\(20\\) points",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Ran both rules forwards from the \\(20\\) points as if they described Zoya; her shirt is not blue, so neither can be true.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-CONDITION:d16-C",
        "description": "Chose Zoya did not reach the final, but she scored \\(20\\) points",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Used only the second rule backwards and ignored the first; scoring \\(20\\) points would have put her in the final, which she did not reach.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "question": "A committee of \\(3\\) is chosen from \\(6\\) pupils. Binu and Chitra will not both be on it. The order does not matter. How many committees are possible? List: Asha, Binu, Chitra, Dev, Esha, Farid",
    "options": [
      {
        "text": "\\(16\\) committees",
        "correct": true,
        "feedback": "Correct. List the committees of \\(3\\) from \\(6\\) pupils in an organised way: \\(10 + 6 + 3 + 1 = 20\\) committees. Binu and Chitra are both on \\(4\\) of them, one of the \\(4\\) other pupils making the third, so \\(20 − 4 = 16\\) committees."
      },
      {
        "text": "\\(4\\) committees",
        "correct": false,
        "feedback": "Chose \\(4\\) committees. Counted only the committees with both Binu and Chitra (any of the \\(4\\) other pupils joins them), which are the ones not allowed; the allowed ones are \\(20 − 4 = 16\\) committees.",
        "misconceptionId": "G7-REPEATRULE:d17-B"
      },
      {
        "text": "\\(12\\) committees",
        "correct": false,
        "feedback": "Chose \\(12\\) committees. Took the \\(4\\) committees with both pupils away twice \\((20 − 4 − 4 = 12)\\), once for each pupil; each of them goes only once, so \\(20 − 4 = 16\\) committees.",
        "misconceptionId": "G7-OVERLAP:d17-C"
      },
      {
        "text": "\\(20\\) committees",
        "correct": false,
        "feedback": "Chose \\(20\\) committees. Listed every committee of \\(3\\) from the \\(6\\) pupils \\((10 + 6 + 3 + 1 = 20)\\) and ignored the rule; the committees with both Binu and Chitra must go, so \\(20 − 4 = 16\\) committees.",
        "misconceptionId": "G7-CONDITION:d17-D"
      }
    ],
    "backward": "No Stage 8 objective covers counting; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REPEATRULE:d17-B",
        "description": "Chose \\(4\\) committees",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Counted only the committees with both Binu and Chitra (any of the \\(4\\) other pupils joins them), which are the ones not allowed; the allowed ones are \\(20 − 4 = 16\\) committees.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G7-OVERLAP:d17-C",
        "description": "Chose \\(12\\) committees",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the \\(4\\) committees with both pupils away twice \\((20 − 4 − 4 = 12)\\), once for each pupil; each of them goes only once, so \\(20 − 4 = 16\\) committees.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-CONDITION:d17-D",
        "description": "Chose \\(20\\) committees",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Listed every committee of \\(3\\) from the \\(6\\) pupils \\((10 + 6 + 3 + 1 = 20)\\) and ignored the rule; the committees with both Binu and Chitra must go, so \\(20 − 4 = 16\\) committees.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "question": "Asha spins a spinner with \\(5\\) equal sections and rolls a fair die. Use the clues to find the probability that the product is a multiple of \\(4\\). Clues: \\(1\\)) The spinner shows \\(5\\) different whole numbers from \\(1\\) to \\(6\\); \\(2\\)) The numbers on the spinner add up to \\(17\\)",
    "options": [
      {
        "text": "\\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{5}\\). Took the spinner numbers as \\(1\\) to \\(5\\); those add to \\(15\\), not \\(17\\), so the missing number is \\(21 − 17 = 4\\), the spinner shows \\(1\\), \\(2\\), \\(3\\), \\(5\\) and \\(6\\), and \\(9\\) of the \\(30\\) outcomes work, which is \\(\\frac{3}{10}\\).",
        "misconceptionId": "G7-MISSINGPART:d18-A"
      },
      {
        "text": "\\(\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{4}\\). Put the \\(9\\) favourable outcomes over \\(36\\), as if the spinner had \\(6\\) sections; it has \\(5\\), so there are \\(5 × 6 = 30\\) outcomes and the probability is \\(\\frac{9}{30} = \\frac{3}{10}\\).",
        "misconceptionId": "G7-OTHER:d18-B"
      },
      {
        "text": "\\(\\frac{7}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{10}\\). Counted the products that are even (\\(21\\) of the \\(30\\) outcomes); a multiple of \\(4\\) needs more than an even product, and only \\(9\\) outcomes have one, so \\(\\frac{3}{10}\\).",
        "misconceptionId": "G7-COUNT:d18-C"
      },
      {
        "text": "\\(\\frac{3}{10}\\)",
        "correct": true,
        "feedback": "Correct. The numbers \\(1\\) to \\(6\\) add to \\(21\\), so the missing number is \\(21 − 17 = 4\\) and the spinner shows \\(1\\), \\(2\\), \\(3\\), \\(5\\) and \\(6\\). With the die that is \\(5 × 6 = 30\\) outcomes. A multiple of \\(4\\) comes from \\(1\\) with \\(4\\), from \\(2\\) with \\(2\\), \\(4\\) or \\(6\\), from \\(3\\) with \\(4\\), from \\(5\\) with \\(4\\), and from \\(6\\) with \\(2\\), \\(4\\) or \\(6\\), which is \\(9\\) outcomes, so the probability is \\(\\frac{9}{30} = \\frac{3}{10}\\)."
      }
    ],
    "backward": "Chapter 12 probability from a list of equally likely outcomes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MISSINGPART:d18-A",
        "description": "Chose \\(\\frac{2}{5}\\)",
        "rootCause": "Missing Part Found With the Wrong Operation — Took the spinner numbers as \\(1\\) to \\(5\\); those add to \\(15\\), not \\(17\\), so the missing number is \\(21 − 17 = 4\\), the spinner shows \\(1\\), \\(2\\), \\(3\\), \\(5\\) and \\(6\\), and \\(9\\) of the \\(30\\) outcomes work, which is \\(\\frac{3}{10}\\).",
        "remediation": "The missing part is the total take away the part you know; check by adding it back."
      },
      {
        "misconceptionId": "G7-OTHER:d18-B",
        "description": "Chose \\(\\frac{1}{4}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Put the \\(9\\) favourable outcomes over \\(36\\), as if the spinner had \\(6\\) sections; it has \\(5\\), so there are \\(5 × 6 = 30\\) outcomes and the probability is \\(\\frac{9}{30} = \\frac{3}{10}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-COUNT:d18-C",
        "description": "Chose \\(\\frac{7}{10}\\)",
        "rootCause": "Counting Off-By-One — Counted the products that are even (\\(21\\) of the \\(30\\) outcomes); a multiple of \\(4\\) needs more than an even product, and only \\(9\\) outcomes have one, so \\(\\frac{3}{10}\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Systematic listing and fence-post",
    "question": "A street grid has one closed street. Ravi walks from the bottom-left corner to the top-right corner, moving only right or up. How many paths avoid the closed street? Grid: \\(3\\) by \\(3\\); blocked \\((1\\,1)\\)-\\((2\\,1)\\)<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"22 12 118 118\" width=\"189\" height=\"189\" role=\"img\" aria-label=\"A coordinate grid with x from 0 to 3 and y from 0 to 3; one square is one unit; the axes are not numbered; the streets are drawn; the closed street is drawn as a red dashed line with a cross.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from 0 to 3 and y from 0 to 3; one square is one unit; the axes are not numbered; the streets are drawn.</title>\n<line class=\"segment\" x1=\"34\" y1=\"118\" x2=\"62\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"34\" y1=\"118\" x2=\"34\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"118\" x2=\"90\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"118\" x2=\"62\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"118\" x2=\"118\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"118\" x2=\"90\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"118\" y1=\"118\" x2=\"118\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"34\" y1=\"90\" x2=\"62\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"34\" y1=\"90\" x2=\"34\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"90\" x2=\"62\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"90\" x2=\"118\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"90\" x2=\"90\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"118\" y1=\"90\" x2=\"118\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"34\" y1=\"62\" x2=\"62\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"34\" y1=\"62\" x2=\"34\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"62\" x2=\"90\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"62\" x2=\"62\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"62\" x2=\"118\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"62\" x2=\"90\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"118\" y1=\"62\" x2=\"118\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"34\" y1=\"34\" x2=\"62\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"34\" x2=\"90\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"34\" x2=\"118\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"closed\" x1=\"62\" y1=\"90\" x2=\"90\" y2=\"90\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-dasharray=\"5 4\"/>\n<path class=\"closed-x\" d=\"M71 85 L81 95 M81 85 L71 95\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"34\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-B\" cx=\"62\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-C\" cx=\"90\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-D\" cx=\"118\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-E\" cx=\"34\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-F\" cx=\"62\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-G\" cx=\"90\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-H\" cx=\"118\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-I\" cx=\"34\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-J\" cx=\"62\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-K\" cx=\"90\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-L\" cx=\"118\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-M\" cx=\"34\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-N\" cx=\"62\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-O\" cx=\"90\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-P\" cx=\"118\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(20\\) paths",
        "correct": false,
        "feedback": "Chose \\(20\\) paths. Counted the paths of the whole grid and ignored the closed street; \\(6\\) of those \\(20\\) paths use it, so \\(20 − 6 = 14\\) paths remain.",
        "misconceptionId": "G7-CONDITION:d19-A"
      },
      {
        "text": "\\(14\\) paths",
        "correct": true,
        "feedback": "Correct. The whole grid has \\(20\\) paths. A path uses the closed street if it reaches the street's left end in \\(2\\) ways and goes on from the right end in \\(3\\) ways, which is \\(2 × 3 = 6\\) paths, so \\(20 − 6 = 14\\) paths."
      },
      {
        "text": "\\(6\\) paths",
        "correct": false,
        "feedback": "Chose \\(6\\) paths. Counted the paths that use the closed street, which are the ones to avoid; the whole grid has \\(20\\) paths, so \\(20 − 6 = 14\\) paths avoid it.",
        "misconceptionId": "G7-COMPLEMENT:d19-C"
      },
      {
        "text": "\\(19\\) paths",
        "correct": false,
        "feedback": "Chose \\(19\\) paths. Took away only \\(1\\) path for the closed street; there are \\(2\\) ways to reach its left end and \\(3\\) ways on from its right end, so \\(2 × 3 = 6\\) paths use it and \\(20 − 6 = 14\\) paths.",
        "misconceptionId": "G7-PATHS:d19-D"
      }
    ],
    "backward": "No Stage 8 objective covers counting the paths on a street grid; new here; fw: Level 4 D7 counts the paths on a grid with a closed first street.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONDITION:d19-A",
        "description": "Chose \\(20\\) paths",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted the paths of the whole grid and ignored the closed street; \\(6\\) of those \\(20\\) paths use it, so \\(20 − 6 = 14\\) paths remain.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:d19-C",
        "description": "Chose \\(6\\) paths",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Counted the paths that use the closed street, which are the ones to avoid; the whole grid has \\(20\\) paths, so \\(20 − 6 = 14\\) paths avoid it.",
        "remediation": "\"At least one\" = all − none. Count the ones to leave out, then take them from the total; do not give the left-out count as the answer."
      },
      {
        "misconceptionId": "G7-PATHS:d19-D",
        "description": "Chose \\(19\\) paths",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Took away only \\(1\\) path for the closed street; there are \\(2\\) ways to reach its left end and \\(3\\) ways on from its right end, so \\(2 × 3 = 6\\) paths use it and \\(20 − 6 = 14\\) paths.",
        "remediation": "List paths systematically: count every path, subtract those through a blocked point, and add back any path removed twice. For shortest routes, total every route."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "question": "A one-way network joins \\(7\\) places, and the Net line gives the length of each road. How many routes from A to G have the least total length? Net: A-B \\(1\\), A-C \\(3\\), A-D \\(2\\), B-C \\(3\\), C-D \\(1\\), B-E \\(4\\), C-E \\(2\\), C-F \\(5\\), D-F \\(4\\), E-F \\(1\\), E-G \\(5\\), F-G \\(4\\)<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"13 1 220 179\" width=\"352\" height=\"286\" role=\"img\" aria-label=\"A coordinate grid with x from 0 to 6 and y from 0 to 4; one square is one unit; the axes are not numbered; point A is marked; point B is marked; point C is marked; point D is marked; point E is marked; point F is marked; point G is marked; segment AB is drawn; segment AC is drawn; segment AD is drawn; segment BC is drawn; segment CD is drawn; segment BE is drawn; segment CE is drawn; segment CF is drawn; segment DF is drawn; segment EF is drawn; segment EG is drawn; segment FG is drawn; an arrow on each road shows the one direction it can be used.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from 0 to 6 and y from 0 to 4; one square is one unit; the axes are not numbered; point A is marked; point B is marked; point C is marked; point D is marked; point E is marked; point F is marked; point G is marked; segment AB is drawn; segment AC is drawn; segment AD is drawn; segment BC is drawn; segment CD is drawn; segment BE is drawn; segment CE is drawn; segment CF is drawn; segment DF is drawn; segment EF is drawn; segment EG is drawn; segment FG is drawn.</title>\n<line class=\"segment\" x1=\"34\" y1=\"90\" x2=\"90\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"69.04,54.96 64.8,66.27 57.73,59.2\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"34\" y1=\"90\" x2=\"90\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"70.8,90 59.8,95 59.8,85\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"34\" y1=\"90\" x2=\"90\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"69.04,125.04 57.73,120.8 64.8,113.73\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"90,70.8 85,59.8 95,59.8\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"90\" x2=\"90\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"90,126.8 85,115.8 95,115.8\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"34\" x2=\"146\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"126.17,52.08 114.09,51.64 118.56,42.69\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"90\" x2=\"146\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"126.17,71.92 118.56,81.31 114.09,72.36\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"90\" x2=\"146\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"126.17,108.08 114.09,107.64 118.56,98.69\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"146\" x2=\"146\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"126.17,127.92 118.56,137.31 114.09,128.36\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"146\" y1=\"62\" x2=\"146\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"146,98.8 141,87.8 151,87.8\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"146\" y1=\"62\" x2=\"202\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"182.17,80.08 170.09,79.64 174.56,70.69\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"146\" y1=\"118\" x2=\"202\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"182.17,99.92 174.56,109.31 170.09,100.36\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"34\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"25\" y=\"95\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"90\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"90\" y=\"23\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"90\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"82\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-D\" cx=\"90\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"90\" y=\"168\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">D</text>\n<circle class=\"pt\" id=\"pt-E\" cx=\"146\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"146\" y=\"51\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">E</text>\n<circle class=\"pt\" id=\"pt-F\" cx=\"146\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"146\" y=\"140\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">F</text>\n<circle class=\"pt\" id=\"pt-G\" cx=\"202\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"211\" y=\"95\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">G</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(4\\) routes",
        "correct": false,
        "feedback": "Chose \\(4\\) routes. Counted the routes that use the fewest roads (A-B-E-G, A-C-E-G, A-C-F-G and A-D-F-G); the fewest roads is not the least length, since A-C-F-G is \\(12\\) long and the least length is \\(10\\), so \\(5\\) routes.",
        "misconceptionId": "G7-BOUNDS:d20-A"
      },
      {
        "text": "\\(10\\) routes",
        "correct": false,
        "feedback": "Chose \\(10\\) routes. Gave the least total length, \\(10\\), in place of the number of routes with that length; the question asks how many routes have it, and \\(5\\) routes do.",
        "misconceptionId": "G7-WRONGQ:d20-B"
      },
      {
        "text": "\\(5\\) routes",
        "correct": true,
        "feedback": "Correct. Write every route in an organised list and add its road lengths: A-B-E-F-G, A-B-E-G, A-C-E-F-G, A-C-E-G and A-D-F-G each come to \\(10\\), and the other six routes come to \\(11\\) or more. The least total length is \\(10\\) and \\(5\\) routes have it."
      },
      {
        "text": "\\(11\\) routes",
        "correct": false,
        "feedback": "Chose \\(11\\) routes. Counted every route of the network and ignored the lengths; only the routes with the least total length count, and that is \\(5\\) routes.",
        "misconceptionId": "G7-CONDITION:d20-D"
      }
    ],
    "backward": "No Stage 8 objective covers counting; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BOUNDS:d20-A",
        "description": "Chose \\(4\\) routes",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Counted the routes that use the fewest roads (A-B-E-G, A-C-E-G, A-C-F-G and A-D-F-G); the fewest roads is not the least length, since A-C-F-G is \\(12\\) long and the least length is \\(10\\), so \\(5\\) routes.",
        "remediation": "Least overlap: the two totals added minus the whole group (or 0). Greatest overlap: the smaller group, unless another condition caps it."
      },
      {
        "misconceptionId": "G7-WRONGQ:d20-B",
        "description": "Chose \\(10\\) routes",
        "rootCause": "Wrong Value Reported — Gave the least total length, \\(10\\), in place of the number of routes with that length; the question asks how many routes have it, and \\(5\\) routes do.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-CONDITION:d20-D",
        "description": "Chose \\(11\\) routes",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted every route of the network and ignored the lengths; only the routes with the least total length count, and that is \\(5\\) routes.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "question": "A pupil picks one top and one bottom. Tops: \\(3\\) shirts or \\(5\\) T-shirts. Bottoms: \\(2\\) shorts or \\(4\\) trousers. Which method counts the outfits correctly?",
    "options": [
      {
        "text": "Multiply every number: \\(3 × 5 × 2 × 4 = 120\\)",
        "correct": false,
        "feedback": "Chose Multiply every number: \\(3 × 5 × 2 × 4 = 120\\). A top is a shirt or a T-shirt, not both, so the \\(3\\) and the \\(5\\) are added to give \\(8\\) tops; the \\(2\\) and the \\(4\\) give \\(6\\) bottoms.",
        "misconceptionId": "G7-OVERLAP:d21-A"
      },
      {
        "text": "Add within each stage, then multiply: \\((3 + 5) × (2 + 4) = 48\\)",
        "correct": true,
        "feedback": "Correct. A top is a shirt or a T-shirt, so there are \\(3 + 5 = 8\\) tops; a bottom is shorts or trousers, so there are \\(2 + 4 = 6\\) bottoms; each top goes with each bottom, so there are \\(8 × 6 = 48\\) outfits."
      },
      {
        "text": "Add every number: \\(3 + 5 + 2 + 4 = 14\\)",
        "correct": false,
        "feedback": "Chose Add every number: \\(3 + 5 + 2 + 4 = 14\\). Adding is right for the tops \\((3 + 5 = 8)\\) and for the bottoms \\((2 + 4 = 6)\\), but a top and a bottom are worn together, so the two totals are multiplied.",
        "misconceptionId": "G7-WRONGOP:d21-C"
      },
      {
        "text": "Multiply within each stage, then add: \\(3 × 5 + 2 × 4 = 23\\)",
        "correct": false,
        "feedback": "Chose Multiply within each stage, then add: \\(3 × 5 + 2 × 4 = 23\\). The shirts and T-shirts are choices for the same top, so they are added: \\(3 + 5 = 8\\) tops and \\(2 + 4 = 6\\) bottoms, and the tops and bottoms are multiplied.",
        "misconceptionId": "G7-PRODRULE:d21-D"
      }
    ],
    "backward": "No Stage 8 objective covers explaining why choices multiply; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:d21-A",
        "description": "Chose Multiply every number: \\(3 × 5 × 2 × 4 = 120\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — A top is a shirt or a T-shirt, not both, so the \\(3\\) and the \\(5\\) are added to give \\(8\\) tops; the \\(2\\) and the \\(4\\) give \\(6\\) bottoms.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-WRONGOP:d21-C",
        "description": "Chose Add every number: \\(3 + 5 + 2 + 4 = 14\\)",
        "rootCause": "Wrong Operation Substituted — Adding is right for the tops \\((3 + 5 = 8)\\) and for the bottoms \\((2 + 4 = 6)\\), but a top and a bottom are worn together, so the two totals are multiplied.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-PRODRULE:d21-D",
        "description": "Chose Multiply within each stage, then add: \\(3 × 5 + 2 × 4 = 23\\)",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — The shirts and T-shirts are choices for the same top, so they are added: \\(3 + 5 = 8\\) tops and \\(2 + 4 = 6\\) bottoms, and the tops and bottoms are multiplied.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Deduction",
    "question": "A coach says: every team that lost at most \\(2\\) matches has at least \\(8\\) points. A win earns \\(2\\) points and there are no draws. The table shows matches played and won. Which team's record shows the coach is wrong? Table: Columns played, won; Lions — \\(6\\), \\(5\\); Tigers — \\(8\\), \\(3\\); Bulls — \\(5\\), \\(3\\); Hawks — \\(7\\), \\(4\\)",
    "options": [
      {
        "text": "Bulls played \\(5\\) matches and won \\(3\\)",
        "correct": true,
        "feedback": "Correct. The Bulls lost \\(5 − 3 = 2\\) matches, which is at most \\(2\\), but have \\(3 × 2 = 6\\) points, fewer than \\(8\\), so they break the claim."
      },
      {
        "text": "Tigers played \\(8\\) matches and won \\(3\\)",
        "correct": false,
        "feedback": "Chose Tigers played \\(8\\) matches and won \\(3\\). The Tigers have only \\(3 × 2 = 6\\) points, but they lost \\(8 − 3 = 5\\) matches, more than \\(2\\), so the claim says nothing about them.",
        "misconceptionId": "G7-MUSTMAY:d22-B"
      },
      {
        "text": "Lions played \\(6\\) matches and won \\(5\\)",
        "correct": false,
        "feedback": "Chose Lions played \\(6\\) matches and won \\(5\\). The Lions lost \\(6 − 5 = 1\\) match and have \\(5 × 2 = 10\\) points, which fits the claim; one record that agrees does not show a claim is wrong.",
        "misconceptionId": "G7-COUNTEREX:d22-C"
      },
      {
        "text": "Hawks played \\(7\\) matches and won \\(4\\)",
        "correct": false,
        "feedback": "Chose Hawks played \\(7\\) matches and won \\(4\\). The Hawks lost \\(7 − 4 = 3\\) matches, which is just over \\(2\\), so the claim is silent about them whatever their points.",
        "misconceptionId": "G7-COUNTEREX:d22-D"
      }
    ],
    "backward": "No Stage 8 objective covers disproving a claim with one case; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MUSTMAY:d22-B",
        "description": "Chose Tigers played \\(8\\) matches and won \\(3\\)",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — The Tigers have only \\(3 × 2 = 6\\) points, but they lost \\(8 − 3 = 5\\) matches, more than \\(2\\), so the claim says nothing about them.",
        "remediation": "A statement must be true only if every case that fits the facts makes it true. If one allowed case breaks it, it only may be true."
      },
      {
        "misconceptionId": "G7-COUNTEREX:d22-C",
        "description": "Chose Lions played \\(6\\) matches and won \\(5\\)",
        "rootCause": "Claim Accepted Without Checking It — The Lions lost \\(6 − 5 = 1\\) match and have \\(5 × 2 = 10\\) points, which fits the claim; one record that agrees does not show a claim is wrong.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G7-COUNTEREX:d22-D",
        "description": "Chose Hawks played \\(7\\) matches and won \\(4\\)",
        "rootCause": "Claim Accepted Without Checking It — The Hawks lost \\(7 − 4 = 3\\) matches, which is just over \\(2\\), so the claim is silent about them whatever their points.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "question": "\\(8\\) players shake hands once with each other, except Binu and Chitra, who do not. Which line is the first mistake? The first mistake is the first line that is wrong, whether or not later lines follow from it. Step 1: \\(8 × 7 = 56\\) Step 2: \\(56 ÷ 2 = 28\\) Step 3: \\(28 − 1 = 27\\)",
    "options": [
      {
        "text": "Step 2: \\(56 ÷ 2 = 28\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(56 ÷ 2 = 28\\). Doubted the halving; Binu with Chitra and Chitra with Binu is one handshake counted twice, so halving \\(56\\) to \\(28\\) is right.",
        "misconceptionId": "G7-LINEJUDGE:d23-A"
      },
      {
        "text": "Step 1: \\(8 × 7 = 56\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(8 × 7 = 56\\). Doubted counting \\(8 × 7\\); it counts each player with the \\(7\\) others, which is right as a count that uses each handshake twice, and Step 2 deals with that.",
        "misconceptionId": "G7-STEP:d23-B"
      },
      {
        "text": "No step is wrong: \\(8 × 7 ÷ 2 − 1 = 27\\)",
        "correct": true,
        "feedback": "Correct. Step 1 counts each player with the \\(7\\) others, \\(56\\) in all, so each handshake twice; Step 2 halves it to \\(28\\) handshakes; Step 3 takes away the \\(1\\) handshake between Binu and Chitra. Every step is right."
      },
      {
        "text": "Step 3: \\(28 − 1 = 27\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(28 − 1 = 27\\). Doubted taking away only \\(1\\); Binu and Chitra are one pair, so exactly \\(1\\) handshake is missing from the \\(28\\) and \\(27\\) is right.",
        "misconceptionId": "G7-LINEJUDGE:d23-D"
      }
    ],
    "backward": "No Stage 8 objective covers counting; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINEJUDGE:d23-A",
        "description": "Chose Step 2: \\(56 ÷ 2 = 28\\)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Doubted the halving; Binu with Chitra and Chitra with Binu is one handshake counted twice, so halving \\(56\\) to \\(28\\) is right.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G7-STEP:d23-B",
        "description": "Chose Step 1: \\(8 × 7 = 56\\)",
        "rootCause": "Error Location Misidentified — Doubted counting \\(8 × 7\\); it counts each player with the \\(7\\) others, which is right as a count that uses each handshake twice, and Step 2 deals with that.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-LINEJUDGE:d23-D",
        "description": "Chose Step 3: \\(28 − 1 = 27\\)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Doubted taking away only \\(1\\); Binu and Chitra are one pair, so exactly \\(1\\) handshake is missing from the \\(28\\) and \\(27\\) is right.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "question": "Four friends sit in a row of four seats. Which statement is correct? List: Asha, Binu, Chitra, Dev",
    "options": [
      {
        "text": "Asha first, Binu next to Chitra: \\(6\\) layouts",
        "correct": false,
        "feedback": "Chose Asha first, Binu next to Chitra: \\(6\\) layouts. Counted the \\(3 × 2 × 1 = 6\\) ways to seat the other three behind Asha and ignored the pair; Binu and Chitra take seats \\(2\\) and \\(3\\) or seats \\(3\\) and \\(4\\) in \\(2\\) orders, so \\(2 × 2 = 4\\) layouts.",
        "misconceptionId": "G7-CONDITION:d24-A"
      },
      {
        "text": "Asha not first, Binu next to Chitra: \\(12\\) layouts",
        "correct": false,
        "feedback": "Chose Asha not first, Binu next to Chitra: \\(12\\) layouts. Gave every layout with Binu next to Chitra and kept the \\(4\\) that have Asha first; those are taken away, so \\(12 − 4 = 8\\) layouts.",
        "misconceptionId": "G7-OTHER:d24-B"
      },
      {
        "text": "Asha first, Binu not next to Chitra: \\(4\\) layouts",
        "correct": false,
        "feedback": "Chose Asha first, Binu not next to Chitra: \\(4\\) layouts. Gave the \\(4\\) layouts with Asha first and the pair together; of the \\(6\\) layouts with Asha first, \\(6 − 4 = 2\\) have Binu not next to Chitra.",
        "misconceptionId": "G7-PAIRS:d24-C"
      },
      {
        "text": "Asha not first, Binu not next to Chitra: \\(10\\) layouts",
        "correct": true,
        "feedback": "Correct. Binu and Chitra side by side form a block with \\(2\\) orders, and the block with Asha and Dev fill the seats in \\(3 × 2 × 1 = 6\\) ways, so \\(6 × 2 = 12\\) layouts have them together and \\(24 − 12 = 12\\) have them apart. With Asha first, \\(2\\) of those \\(12\\) have Binu not next to Chitra, so \\(12 − 2 = 10\\) layouts have Asha not first."
      }
    ],
    "backward": "No Stage 8 objective covers choosing which counting statement is correct; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONDITION:d24-A",
        "description": "Chose Asha first, Binu next to Chitra: \\(6\\) layouts",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted the \\(3 × 2 × 1 = 6\\) ways to seat the other three behind Asha and ignored the pair; Binu and Chitra take seats \\(2\\) and \\(3\\) or seats \\(3\\) and \\(4\\) in \\(2\\) orders, so \\(2 × 2 = 4\\) layouts.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G7-OTHER:d24-B",
        "description": "Chose Asha not first, Binu next to Chitra: \\(12\\) layouts",
        "rootCause": "Not Yet Grouped (Grade 7) — Gave every layout with Binu next to Chitra and kept the \\(4\\) that have Asha first; those are taken away, so \\(12 − 4 = 8\\) layouts.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-PAIRS:d24-C",
        "description": "Chose Asha first, Binu not next to Chitra: \\(4\\) layouts",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Gave the \\(4\\) layouts with Asha first and the pair together; of the \\(6\\) layouts with Asha first, \\(6 − 4 = 2\\) have Binu not next to Chitra.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Systematic listing and fence-post",
    "question": "A town grid has one street closed for a procession. Kabir cycles from the bottom-left corner to the top-right corner, moving only right or up. How many paths avoid the closed street? Grid: \\(3\\) by \\(3\\); blocked \\((2\\,0)\\)-\\((2\\,1)\\)<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"22 12 118 118\" width=\"189\" height=\"189\" role=\"img\" aria-label=\"A coordinate grid with x from 0 to 3 and y from 0 to 3; one square is one unit; the axes are not numbered; the streets are drawn; the closed street is drawn as a red dashed line with a cross.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from 0 to 3 and y from 0 to 3; one square is one unit; the axes are not numbered; the streets are drawn.</title>\n<line class=\"segment\" x1=\"34\" y1=\"118\" x2=\"62\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"34\" y1=\"118\" x2=\"34\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"118\" x2=\"90\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"118\" x2=\"62\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"118\" x2=\"118\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"118\" y1=\"118\" x2=\"118\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"34\" y1=\"90\" x2=\"62\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"34\" y1=\"90\" x2=\"34\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"90\" x2=\"90\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"90\" x2=\"62\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"90\" x2=\"118\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"90\" x2=\"90\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"118\" y1=\"90\" x2=\"118\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"34\" y1=\"62\" x2=\"62\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"34\" y1=\"62\" x2=\"34\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"62\" x2=\"90\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"62\" x2=\"62\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"62\" x2=\"118\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"62\" x2=\"90\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"118\" y1=\"62\" x2=\"118\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"34\" y1=\"34\" x2=\"62\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"34\" x2=\"90\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"34\" x2=\"118\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"closed\" x1=\"90\" y1=\"118\" x2=\"90\" y2=\"90\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-dasharray=\"5 4\"/>\n<path class=\"closed-x\" d=\"M85 99 L95 109 M95 99 L85 109\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"34\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-B\" cx=\"62\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-C\" cx=\"90\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-D\" cx=\"118\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-E\" cx=\"34\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-F\" cx=\"62\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-G\" cx=\"90\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-H\" cx=\"118\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-I\" cx=\"34\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-J\" cx=\"62\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-K\" cx=\"90\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-L\" cx=\"118\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-M\" cx=\"34\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-N\" cx=\"62\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-O\" cx=\"90\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-P\" cx=\"118\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(20\\) paths",
        "correct": false,
        "feedback": "Chose \\(20\\) paths. Counted the paths of the whole grid and ignored the closed street; \\(3\\) of those \\(20\\) paths use it, so \\(20 − 3 = 17\\) paths remain.",
        "misconceptionId": "G7-CONDITION:r1-A"
      },
      {
        "text": "\\(16\\) paths",
        "correct": false,
        "feedback": "Chose \\(16\\) paths. Took away \\(1 + 3 = 4\\), the two counts added; the paths that use the street are the two counts multiplied, \\(1 × 3 = 3\\), so \\(20 − 3 = 17\\) paths.",
        "misconceptionId": "G7-PATHS:r1-B"
      },
      {
        "text": "\\(23\\) paths",
        "correct": false,
        "feedback": "Chose \\(23\\) paths. Added the \\(3\\) paths that use the closed street instead of taking them away; they cannot be walked, so \\(20 − 3 = 17\\) paths.",
        "misconceptionId": "G7-PRODRULE:r1-C"
      },
      {
        "text": "\\(17\\) paths",
        "correct": true,
        "feedback": "Correct. The whole grid has \\(20\\) paths. A path uses the closed street if it reaches the street's lower end in \\(1\\) way and goes on from its upper end in \\(3\\) ways, which is \\(1 × 3 = 3\\) paths, so \\(20 − 3 = 17\\) paths."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the paths on a street grid with a closed street.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONDITION:r1-A",
        "description": "Chose \\(20\\) paths",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted the paths of the whole grid and ignored the closed street; \\(3\\) of those \\(20\\) paths use it, so \\(20 − 3 = 17\\) paths remain.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G7-PATHS:r1-B",
        "description": "Chose \\(16\\) paths",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Took away \\(1 + 3 = 4\\), the two counts added; the paths that use the street are the two counts multiplied, \\(1 × 3 = 3\\), so \\(20 − 3 = 17\\) paths.",
        "remediation": "List paths systematically: count every path, subtract those through a blocked point, and add back any path removed twice. For shortest routes, total every route."
      },
      {
        "misconceptionId": "G7-PRODRULE:r1-C",
        "description": "Chose \\(23\\) paths",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(3\\) paths that use the closed street instead of taking them away; they cannot be walked, so \\(20 − 3 = 17\\) paths.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "question": "Rickshaws run one way on the roads of this map, and the Net line gives the length of each road. How many different routes from P to \\(V\\) are as short as possible? Net: P-Q \\(1\\), P-R \\(2\\), Q-R \\(1\\), R-S \\(1\\), Q-T \\(4\\), R-T \\(2\\), R-U \\(4\\), S-U \\(3\\), T-U \\(3\\), T-\\(V\\) \\(4\\), U-\\(V\\) \\(1\\)<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"13 1 220 179\" width=\"352\" height=\"286\" role=\"img\" aria-label=\"A coordinate grid with x from 0 to 6 and y from 0 to 4; one square is one unit; the axes are not numbered; point P is marked; point Q is marked; point R is marked; point S is marked; point T is marked; point U is marked; point V is marked; segment PQ is drawn; segment PR is drawn; segment QR is drawn; segment RS is drawn; segment QT is drawn; segment RT is drawn; segment RU is drawn; segment SU is drawn; segment TU is drawn; segment TV is drawn; segment UV is drawn; an arrow on each road shows the one direction it can be used.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from 0 to 6 and y from 0 to 4; one square is one unit; the axes are not numbered; point P is marked; point Q is marked; point R is marked; point S is marked; point T is marked; point U is marked; point V is marked; segment PQ is drawn; segment PR is drawn; segment QR is drawn; segment RS is drawn; segment QT is drawn; segment RT is drawn; segment RU is drawn; segment SU is drawn; segment TU is drawn; segment TV is drawn; segment UV is drawn.</title>\n<line class=\"segment\" x1=\"34\" y1=\"90\" x2=\"90\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"69.04,125.04 57.73,120.8 64.8,113.73\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"34\" y1=\"90\" x2=\"90\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"70.8,90 59.8,95 59.8,85\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"146\" x2=\"90\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"90,109.2 95,120.2 85,120.2\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"90\" x2=\"90\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"90,53.2 95,64.2 85,64.2\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"146\" x2=\"146\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"126.17,127.92 118.56,137.31 114.09,128.36\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"90\" x2=\"146\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"126.17,108.08 114.09,107.64 118.56,98.69\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"90\" x2=\"146\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"126.17,71.92 118.56,81.31 114.09,72.36\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"34\" x2=\"146\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"126.17,52.08 114.09,51.64 118.56,42.69\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"146\" y1=\"118\" x2=\"146\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"146,81.2 151,92.2 141,92.2\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"146\" y1=\"118\" x2=\"202\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"182.17,99.92 174.56,109.31 170.09,100.36\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"146\" y1=\"62\" x2=\"202\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"182.17,80.08 170.09,79.64 174.56,70.69\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-P\" cx=\"34\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"25\" y=\"95\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"90\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"90\" y=\"168\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n<circle class=\"pt\" id=\"pt-R\" cx=\"90\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"82\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">R</text>\n<circle class=\"pt\" id=\"pt-S\" cx=\"90\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"90\" y=\"23\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">S</text>\n<circle class=\"pt\" id=\"pt-T\" cx=\"146\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"146\" y=\"140\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">T</text>\n<circle class=\"pt\" id=\"pt-U\" cx=\"146\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"146\" y=\"51\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">U</text>\n<circle class=\"pt\" id=\"pt-V\" cx=\"202\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"211\" y=\"95\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">V</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(6\\) routes",
        "correct": false,
        "feedback": "Chose \\(6\\) routes. Took the shorter first road, P-Q, and counted every route that starts with it; a short first road does not make a short route, since P-Q-T-\\(V\\) is \\(9\\) long, and the routes of least length are \\(4\\) routes.",
        "misconceptionId": "G7-PATHS:r2-A"
      },
      {
        "text": "\\(4\\) routes",
        "correct": true,
        "feedback": "Correct. Write every route in an organised list and add the road lengths: P-Q-R-S-U-\\(V\\), P-Q-R-U-\\(V\\), P-R-S-U-\\(V\\) and P-R-U-\\(V\\) each come to \\(7\\), and the other six routes come to \\(8\\) or more. The least total length is \\(7\\) and \\(4\\) routes have it."
      },
      {
        "text": "\\(10\\) routes",
        "correct": false,
        "feedback": "Chose \\(10\\) routes. Counted every route of the network and ignored the lengths; only the routes of least total length count, and those are \\(4\\) routes.",
        "misconceptionId": "G7-CONDITION:r2-C"
      },
      {
        "text": "\\(8\\) routes",
        "correct": false,
        "feedback": "Chose \\(8\\) routes. Counted the routes that are at most \\(1\\) longer than the least length (the four of length \\(7\\) and the four of length \\(8\\)); only the routes of the least length count, so \\(4\\) routes.",
        "misconceptionId": "G7-ATLEAST:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the routes of a one-way network were listed and compared by length.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PATHS:r2-A",
        "description": "Chose \\(6\\) routes",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Took the shorter first road, P-Q, and counted every route that starts with it; a short first road does not make a short route, since P-Q-T-\\(V\\) is \\(9\\) long, and the routes of least length are \\(4\\) routes.",
        "remediation": "List paths systematically: count every path, subtract those through a blocked point, and add back any path removed twice. For shortest routes, total every route."
      },
      {
        "misconceptionId": "G7-CONDITION:r2-C",
        "description": "Chose \\(10\\) routes",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted every route of the network and ignored the lengths; only the routes of least total length count, and those are \\(4\\) routes.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G7-ATLEAST:r2-D",
        "description": "Chose \\(8\\) routes",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Counted the routes that are at most \\(1\\) longer than the least length (the four of length \\(7\\) and the four of length \\(8\\)); only the routes of the least length count, so \\(4\\) routes.",
        "remediation": "At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "question": "A pupil picks one snack and one drink. Snacks: \\(3\\) fruits or \\(6\\) biscuits. Drinks: \\(2\\) juices or \\(3\\) shakes. Which method counts the plans correctly?",
    "options": [
      {
        "text": "Add within the first stage only, then multiply: \\((3 + 6) × 2 × 3 = 54\\)",
        "correct": false,
        "feedback": "Chose Add within the first stage only, then multiply: \\((3 + 6) × 2 × 3 = 54\\). Both stages have two kinds of choice, so the juices and the shakes are added too: \\(2 + 3 = 5\\) drinks, not multiplied.",
        "misconceptionId": "G7-OVERLAP:r3-A"
      },
      {
        "text": "Match the choices across: \\(3 × 2 + 6 × 3 = 24\\)",
        "correct": false,
        "feedback": "Chose Match the choices across: \\(3 × 2 + 6 × 3 = 24\\). This pairs each kind of snack with only one kind of drink; every one of the \\(9\\) snacks can go with every one of the \\(5\\) drinks, so the totals are multiplied: \\(9 × 5 = 45\\) plans.",
        "misconceptionId": "G7-CASEWORK:r3-B"
      },
      {
        "text": "Add within each stage, then multiply: \\((3 + 6) × (2 + 3) = 45\\)",
        "correct": true,
        "feedback": "Correct. A snack is a fruit or a biscuit, so there are \\(3 + 6 = 9\\) snacks; a drink is a juice or a shake, so there are \\(2 + 3 = 5\\) drinks; each snack goes with each drink, so there are \\(9 × 5 = 45\\) plans."
      },
      {
        "text": "Multiply every number: \\(3 × 6 × 2 × 3 = 108\\)",
        "correct": false,
        "feedback": "Chose Multiply every number: \\(3 × 6 × 2 × 3 = 108\\). A snack is a fruit or a biscuit, not both, so the \\(3\\) and the \\(6\\) are added; the same holds for the drinks, which are added to give \\(5\\).",
        "misconceptionId": "G7-OVERLAP:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for explaining why choices multiply.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:r3-A",
        "description": "Chose Add within the first stage only, then multiply: \\((3 + 6) × 2 × 3 = 54\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Both stages have two kinds of choice, so the juices and the shakes are added too: \\(2 + 3 = 5\\) drinks, not multiplied.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-CASEWORK:r3-B",
        "description": "Chose Match the choices across: \\(3 × 2 + 6 × 3 = 24\\)",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — This pairs each kind of snack with only one kind of drink; every one of the \\(9\\) snacks can go with every one of the \\(5\\) drinks, so the totals are multiplied: \\(9 × 5 = 45\\) plans.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G7-OVERLAP:r3-D",
        "description": "Chose Multiply every number: \\(3 × 6 × 2 × 3 = 108\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — A snack is a fruit or a biscuit, not both, so the \\(3\\) and the \\(6\\) are added; the same holds for the drinks, which are added to give \\(5\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Deduction",
    "question": "A coach says: every team that lost at most \\(1\\) match has at least \\(12\\) points. A win earns \\(3\\) points and there are no draws. The table shows matches played and won. Which team's record shows the coach is wrong? Table: Columns played, won; Kites — \\(6\\), \\(5\\); Doves — \\(4\\), \\(3\\); Owls — \\(5\\), \\(4\\); Eagles — \\(6\\), \\(4\\)",
    "options": [
      {
        "text": "Doves played \\(4\\) matches and won \\(3\\)",
        "correct": true,
        "feedback": "Correct. The Doves lost \\(4 − 3 = 1\\) match, which is at most \\(1\\), but have \\(3 × 3 = 9\\) points, fewer than \\(12\\), so they break the claim."
      },
      {
        "text": "Kites played \\(6\\) matches and won \\(5\\)",
        "correct": false,
        "feedback": "Chose Kites played \\(6\\) matches and won \\(5\\). Set the \\(5\\) wins against \\(12\\) instead of the points; the Kites have \\(5 × 3 = 15\\) points and lost only \\(1\\) match, so they meet the claim.",
        "misconceptionId": "G7-INCOMPLETE:r4-B"
      },
      {
        "text": "Owls played \\(5\\) matches and won \\(4\\)",
        "correct": false,
        "feedback": "Chose Owls played \\(5\\) matches and won \\(4\\). Read at least \\(12\\) as more than \\(12\\); the Owls have \\(4 × 3 = 12\\) points, which is at least \\(12\\), and lost \\(1\\) match, so the claim holds for them.",
        "misconceptionId": "G7-ATLEAST:r4-C"
      },
      {
        "text": "Eagles played \\(6\\) matches and won \\(4\\)",
        "correct": false,
        "feedback": "Chose Eagles played \\(6\\) matches and won \\(4\\). The Eagles lost \\(6 − 4 = 2\\) matches, more than \\(1\\), so the claim does not cover them; their \\(4 × 3 = 12\\) points would not break it anyway.",
        "misconceptionId": "G7-PROBTOTAL:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the one record that breaks a claim.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r4-B",
        "description": "Chose Kites played \\(6\\) matches and won \\(5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Set the \\(5\\) wins against \\(12\\) instead of the points; the Kites have \\(5 × 3 = 15\\) points and lost only \\(1\\) match, so they meet the claim.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-ATLEAST:r4-C",
        "description": "Chose Owls played \\(5\\) matches and won \\(4\\)",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Read at least \\(12\\) as more than \\(12\\); the Owls have \\(4 × 3 = 12\\) points, which is at least \\(12\\), and lost \\(1\\) match, so the claim holds for them.",
        "remediation": "At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:r4-D",
        "description": "Chose Eagles played \\(6\\) matches and won \\(4\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — The Eagles lost \\(6 − 4 = 2\\) matches, more than \\(1\\), so the claim does not cover them; their \\(4 × 3 = 12\\) points would not break it anyway.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "question": "A carrom club has \\(7\\) players. Every two players play one game, except Dev and Esha. Which line is the first mistake? The first mistake is the first line that is wrong, whether or not later lines follow from it. Step 1: \\(6 + 5 + 4 + 3 + 2 + 1 = 21\\) Step 2: Dev and Esha do not play, so \\(1\\) game less Step 3: \\(21 − 1 = 20\\)",
    "options": [
      {
        "text": "No step is wrong: \\(6 + 5 + 4 + 3 + 2 + 1 − 1 = 20\\)",
        "correct": true,
        "feedback": "Correct. Step 1 lists each player with the players after, \\(21\\) games in all; Step 2 sees that Dev and Esha are one pair, so \\(1\\) game is missing; Step 3 gives \\(21 − 1 = 20\\) games. Every step is right."
      },
      {
        "text": "Step 2: Dev and Esha do not play, so \\(1\\) game less",
        "correct": false,
        "feedback": "Chose Step 2: Dev and Esha do not play, so \\(1\\) game less. Doubted taking away \\(1\\); Dev with Esha and Esha with Dev are the same game, so \\(1\\) game and not \\(2\\) is missing.",
        "misconceptionId": "G7-LINEJUDGE:r5-B"
      },
      {
        "text": "Step 3: \\(21 − 1 = 20\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(21 − 1 = 20\\). Doubted the subtraction; \\(21\\) games less the \\(1\\) missing game leaves \\(20\\) games, so the arithmetic is right.",
        "misconceptionId": "G7-LINEJUDGE:r5-C"
      },
      {
        "text": "Step 1: \\(6 + 5 + 4 + 3 + 2 + 1 = 21\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(6 + 5 + 4 + 3 + 2 + 1 = 21\\). Doubted the list starting at \\(6\\); the first of \\(7\\) players plays the \\(6\\) others, the next only the \\(5\\) after, and so on, so the sum \\(21\\) is right.",
        "misconceptionId": "G7-LINEJUDGE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking a count of pairs with one pair left out.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINEJUDGE:r5-B",
        "description": "Chose Step 2: Dev and Esha do not play, so \\(1\\) game less",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Doubted taking away \\(1\\); Dev with Esha and Esha with Dev are the same game, so \\(1\\) game and not \\(2\\) is missing.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G7-LINEJUDGE:r5-C",
        "description": "Chose Step 3: \\(21 − 1 = 20\\)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Doubted the subtraction; \\(21\\) games less the \\(1\\) missing game leaves \\(20\\) games, so the arithmetic is right.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G7-LINEJUDGE:r5-D",
        "description": "Chose Step 1: \\(6 + 5 + 4 + 3 + 2 + 1 = 21\\)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Doubted the list starting at \\(6\\); the first of \\(7\\) players plays the \\(6\\) others, the next only the \\(5\\) after, and so on, so the sum \\(21\\) is right.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "question": "Five pupils stand in a line for a photograph. Which statement is correct? List: Tara, Uma, Ravi, Sana, Vimal",
    "options": [
      {
        "text": "Tara last, Uma next to Ravi: \\(6\\) layouts",
        "correct": false,
        "feedback": "Chose Tara last, Uma next to Ravi: \\(6\\) layouts. Counted the pair in one order only (\\(3\\) places and \\(2\\) ways for the others); Uma and Ravi can swap, so there are \\(3 × 2 × 2 = 12\\) layouts.",
        "misconceptionId": "G7-ORDERMATTERS:r6-A"
      },
      {
        "text": "Tara not last, Uma not next to Ravi: \\(60\\) layouts",
        "correct": true,
        "feedback": "Correct. Uma and Ravi side by side form a block with \\(2\\) orders, and the block with the other three fill the places in \\(4 × 3 × 2 × 1 = 24\\) ways, so \\(48\\) layouts have them together and \\(120 − 48 = 72\\) have them apart. With Tara last, the other four give \\(3 × 2 × 2 = 12\\) layouts with the pair together and \\(24 − 12 = 12\\) apart, so Tara not last gives \\(72 − 12 = 60\\) layouts."
      },
      {
        "text": "Tara not last, Uma next to Ravi: \\(48\\) layouts",
        "correct": false,
        "feedback": "Chose Tara not last, Uma next to Ravi: \\(48\\) layouts. Gave all the \\(48\\) layouts with Uma next to Ravi and never took away the \\(12\\) layouts that have Tara last, so \\(48 − 12 = 36\\) layouts.",
        "misconceptionId": "G7-OTHER:r6-C"
      },
      {
        "text": "Tara last, Uma not next to Ravi: \\(18\\) layouts",
        "correct": false,
        "feedback": "Chose Tara last, Uma not next to Ravi: \\(18\\) layouts. Took \\(24\\) layouts with Tara last and removed only the \\(6\\) that have the pair together in one order; both orders count, so \\(12\\) are removed and \\(24 − 12 = 12\\) layouts remain.",
        "misconceptionId": "G7-ORDERMATTERS:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a layout count with a person restricted and a pair kept together or apart.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ORDERMATTERS:r6-A",
        "description": "Chose Tara last, Uma next to Ravi: \\(6\\) layouts",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Counted the pair in one order only (\\(3\\) places and \\(2\\) ways for the others); Uma and Ravi can swap, so there are \\(3 × 2 × 2 = 12\\) layouts.",
        "remediation": "Read whether order matters. If AB and BA are the same, count each pair once (divide ordered counts by 2). If order matters, count both."
      },
      {
        "misconceptionId": "G7-OTHER:r6-C",
        "description": "Chose Tara not last, Uma next to Ravi: \\(48\\) layouts",
        "rootCause": "Not Yet Grouped (Grade 7) — Gave all the \\(48\\) layouts with Uma next to Ravi and never took away the \\(12\\) layouts that have Tara last, so \\(48 − 12 = 36\\) layouts.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-ORDERMATTERS:r6-D",
        "description": "Chose Tara last, Uma not next to Ravi: \\(18\\) layouts",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Took \\(24\\) layouts with Tara last and removed only the \\(6\\) that have the pair together in one order; both orders count, so \\(12\\) are removed and \\(24 − 12 = 12\\) layouts remain.",
        "remediation": "Read whether order matters. If AB and BA are the same, count each pair once (divide ordered counts by 2). If order matters, count both."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Systematic listing and fence-post",
    "question": "Kabir writes every entry with a first and a second number, each from \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), whose sum is not \\(6\\). Which line is the first mistake: the first line that is wrong, whether or not later lines follow? Step 1: \\(5 × 5 = 25\\) entries in all Step 2: \\(4\\) entries have a sum of \\(6\\) Step 3: \\(25 − 4 = 21\\) entries",
    "options": [
      {
        "text": "No step is wrong: \\(25 − 4 = 21\\) entries",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(25 − 4 = 21\\) entries. Thought the entries with a sum of \\(6\\) were all found, but \\(3\\) and \\(3\\) also make \\(6\\) and was left out, so the working has \\(4\\) where there are \\(5\\) and Step 2 is the wrong line.",
        "misconceptionId": "G7-STEP:r7-A"
      },
      {
        "text": "Step 1: \\(5 × 5 = 25\\) entries in all",
        "correct": false,
        "feedback": "Chose Step 1: \\(5 × 5 = 25\\) entries in all. Thought the same number twice is not allowed, giving \\(5 × 4 = 20\\); the stem lets both numbers be equal, so \\(5 × 5 = 25\\) is right.",
        "misconceptionId": "G7-REPEATRULE:r7-B"
      },
      {
        "text": "Step 2: \\(4\\) entries have a sum of \\(6\\)",
        "correct": true,
        "feedback": "Correct. The entries with a sum of \\(6\\) are \\(1\\) and \\(5\\), \\(2\\) and \\(4\\), \\(3\\) and \\(3\\), \\(4\\) and \\(2\\), \\(5\\) and \\(1\\), which is \\(5\\); Step 2 left out \\(3\\) and \\(3\\), so the right count is \\(25 − 5 = 20\\) entries."
      },
      {
        "text": "Step 3: \\(25 − 4 = 21\\) entries",
        "correct": false,
        "feedback": "Chose Step 3: \\(25 − 4 = 21\\) entries. Thought the answer should be \\(25 + 4\\) because the sum \\(6\\) entries are wanted; the stem keeps entries whose sum is not \\(6\\), so taking away is right and \\(25 − 4 = 21\\) is correct for the \\(4\\) the working carries.",
        "misconceptionId": "G7-CARRY:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking a counting working line by line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r7-A",
        "description": "Chose No step is wrong: \\(25 − 4 = 21\\) entries",
        "rootCause": "Error Location Misidentified — Thought the entries with a sum of \\(6\\) were all found, but \\(3\\) and \\(3\\) also make \\(6\\) and was left out, so the working has \\(4\\) where there are \\(5\\) and Step 2 is the wrong line.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-REPEATRULE:r7-B",
        "description": "Chose Step 1: \\(5 × 5 = 25\\) entries in all",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Thought the same number twice is not allowed, giving \\(5 × 4 = 20\\); the stem lets both numbers be equal, so \\(5 × 5 = 25\\) is right.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G7-CARRY:r7-D",
        "description": "Chose Step 3: \\(25 − 4 = 21\\) entries",
        "rootCause": "Carry Missed or Doubled When Adding — Thought the answer should be \\(25 + 4\\) because the sum \\(6\\) entries are wanted; the stem keeps entries whose sum is not \\(6\\), so taking away is right and \\(25 − 4 = 21\\) is correct for the \\(4\\) the working carries.",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "question": "A wire cube has \\(8\\) corners, and a triangle is made from any \\(3\\) of them. How many of these triangles have no side joining two opposite corners of the cube?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"54 54 58.44499999999999 62.443\" width=\"175\" height=\"187\" role=\"img\" aria-label=\"A solid with square faces of one size, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. Edges that cannot be seen are not drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with square faces of one size, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. Edges that cannot be seen are not drawn.</title>\n<line class=\"edge-visible\" x1=\"106.445\" y1=\"97.999\" x2=\"89.445\" y2=\"110.443\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"106.445\" y1=\"97.999\" x2=\"106.445\" y2=\"67.185\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"89.445\" y1=\"110.443\" x2=\"60\" y2=\"103.258\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"89.445\" y1=\"110.443\" x2=\"89.445\" y2=\"79.628\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"103.258\" x2=\"60\" y2=\"72.444\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"77\" y1=\"60\" x2=\"106.445\" y2=\"67.185\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"77\" y1=\"60\" x2=\"60\" y2=\"72.444\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"106.445\" y1=\"67.185\" x2=\"89.445\" y2=\"79.628\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"89.445\" y1=\"79.628\" x2=\"60\" y2=\"72.444\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(56\\) triangles",
        "correct": false,
        "feedback": "Chose \\(56\\) triangles. Counted every way to choose \\(3\\) of the \\(8\\) corners and took none away; the triangles with a side joining two opposite corners must go, so \\(56 − 24 = 32\\) triangles.",
        "misconceptionId": "G7-COMPLEMENT:r8-A"
      },
      {
        "text": "\\(28\\) triangles",
        "correct": false,
        "feedback": "Chose \\(28\\) triangles. Gave each pair of opposite corners \\(7\\) choices for the third corner (\\(4 × 7 = 28\\), then \\(56 − 28\\)); two of the \\(8\\) corners are the pair itself, leaving \\(6\\), so \\(4 × 6 = 24\\) triangles go and \\(56 − 24 = 32\\) triangles stay.",
        "misconceptionId": "G7-WRONGOP:r8-B"
      },
      {
        "text": "\\(36\\) triangles",
        "correct": false,
        "feedback": "Chose \\(36\\) triangles. Gave each pair of opposite corners only \\(5\\) choices for the third corner (\\(4 × 5 = 20\\), then \\(56 − 20\\)); the third corner can be any of the \\(6\\) other corners, so \\(4 × 6 = 24\\) triangles go and \\(56 − 24 = 32\\) triangles stay.",
        "misconceptionId": "G7-INCOMPLETE:r8-C"
      },
      {
        "text": "\\(32\\) triangles",
        "correct": true,
        "feedback": "Correct. Choosing \\(3\\) of the \\(8\\) corners, not in order, gives \\(8 × 7 × 6 ÷ 6 = 56\\) triangles. There are \\(4\\) pairs of opposite corners and the third corner is any of the other \\(6\\), and no triangle has two such sides, so \\(4 × 6 = 24\\) triangles have one and \\(56 − 24 = 32\\) triangles do not."
      }
    ],
    "backward": "Earlier in this chapter the triangles of a cube were counted as all minus those with a given kind of side.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPLEMENT:r8-A",
        "description": "Chose \\(56\\) triangles",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Counted every way to choose \\(3\\) of the \\(8\\) corners and took none away; the triangles with a side joining two opposite corners must go, so \\(56 − 24 = 32\\) triangles.",
        "remediation": "\"At least one\" = all − none. Count the ones to leave out, then take them from the total; do not give the left-out count as the answer."
      },
      {
        "misconceptionId": "G7-WRONGOP:r8-B",
        "description": "Chose \\(28\\) triangles",
        "rootCause": "Wrong Operation Substituted — Gave each pair of opposite corners \\(7\\) choices for the third corner (\\(4 × 7 = 28\\), then \\(56 − 28\\)); two of the \\(8\\) corners are the pair itself, leaving \\(6\\), so \\(4 × 6 = 24\\) triangles go and \\(56 − 24 = 32\\) triangles stay.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r8-C",
        "description": "Chose \\(36\\) triangles",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave each pair of opposite corners only \\(5\\) choices for the third corner (\\(4 × 5 = 20\\), then \\(56 − 20\\)); the third corner can be any of the \\(6\\) other corners, so \\(4 × 6 = 24\\) triangles go and \\(56 − 24 = 32\\) triangles stay.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "question": "A ticket has a digit from \\(1\\) to \\(6\\), then a digit from \\(1\\) to \\(4\\) that differs from the first digit, then a colour, red or blue. How many ways can the ticket be made?",
    "options": [
      {
        "text": "\\(40\\) ways",
        "correct": true,
        "feedback": "Correct. A first digit of \\(1\\) to \\(4\\) leaves \\(3\\) second digits: \\(4 × 3 = 12\\). A first digit of \\(5\\) or \\(6\\) leaves all \\(4\\): \\(2 × 4 = 8\\). That is \\(12 + 8 = 20\\) pairs of digits, and each goes with each of the \\(2\\) colours, so there are \\(20 × 2 = 40\\) ways."
      },
      {
        "text": "\\(46\\) ways",
        "correct": false,
        "feedback": "Chose \\(46\\) ways. Took only one pair away from the \\(6 × 4 = 24\\) pairs \\((23 × 2)\\); each first digit from \\(1\\) to \\(4\\) has its own matching second digit to remove, so \\(4\\) pairs go, leaving \\(20\\) pairs and \\(40\\) ways.",
        "misconceptionId": "G7-CASEWORK:r9-B"
      },
      {
        "text": "\\(24\\) ways",
        "correct": false,
        "feedback": "Chose \\(24\\) ways. Counted only the tickets whose first digit is \\(1\\) to \\(4\\) \\((4 × 3 × 2)\\); a first digit of \\(5\\) or \\(6\\) can go with all \\(4\\) second digits, so that case counts too.",
        "misconceptionId": "G7-CASEWORK:r9-C"
      },
      {
        "text": "\\(22\\) ways",
        "correct": false,
        "feedback": "Chose \\(22\\) ways. Counted the pairs of digits correctly \\((12 + 8 = 20)\\) and then added the \\(2\\) colours \\((20 + 2 = 22)\\); each pair goes with each colour, so the pairs are multiplied by \\(2\\).",
        "misconceptionId": "G7-PRODRULE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting a stage that depends on the first by cases.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CASEWORK:r9-B",
        "description": "Chose \\(46\\) ways",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Took only one pair away from the \\(6 × 4 = 24\\) pairs \\((23 × 2)\\); each first digit from \\(1\\) to \\(4\\) has its own matching second digit to remove, so \\(4\\) pairs go, leaving \\(20\\) pairs and \\(40\\) ways.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G7-CASEWORK:r9-C",
        "description": "Chose \\(24\\) ways",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Counted only the tickets whose first digit is \\(1\\) to \\(4\\) \\((4 × 3 × 2)\\); a first digit of \\(5\\) or \\(6\\) can go with all \\(4\\) second digits, so that case counts too.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G7-PRODRULE:r9-D",
        "description": "Chose \\(22\\) ways",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Counted the pairs of digits correctly \\((12 + 8 = 20)\\) and then added the \\(2\\) colours \\((20 + 2 = 22)\\); each pair goes with each colour, so the pairs are multiplied by \\(2\\).",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Deduction",
    "question": "Two rules: if a student got \\(90\\) marks, he won a medal; if a student won a medal, he joined the school team. Rohan did not join the school team. Which statement must be true?",
    "options": [
      {
        "text": "Rohan got \\(90\\) marks",
        "correct": false,
        "feedback": "Chose Rohan got \\(90\\) marks. Used the first rule on its own as if it were a fact; \\(90\\) marks would mean a medal and a place in the school team, which Rohan does not have.",
        "misconceptionId": "G7-CASEWORK:r10-A"
      },
      {
        "text": "Rohan won a medal",
        "correct": false,
        "feedback": "Chose Rohan won a medal. Read the school team rule as going from the team back to the medal; the rule says a medal leads to the team, and Rohan is not on it, so he has no medal.",
        "misconceptionId": "G7-WORKBACK:r10-B"
      },
      {
        "text": "Rohan did not win a medal and did not get \\(90\\) marks",
        "correct": true,
        "feedback": "Correct. A medal would mean a place in the school team, so Rohan won no medal; \\(90\\) marks would mean a medal, so he did not get \\(90\\) marks either."
      },
      {
        "text": "Rohan did not get \\(90\\) marks, but he won a medal",
        "correct": false,
        "feedback": "Chose Rohan did not get \\(90\\) marks, but he won a medal. Split the chain after its first rule; a medal would put Rohan in the school team, so he cannot have won one.",
        "misconceptionId": "G7-NUMLINE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for chaining two if-then rules.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CASEWORK:r10-A",
        "description": "Chose Rohan got \\(90\\) marks",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Used the first rule on its own as if it were a fact; \\(90\\) marks would mean a medal and a place in the school team, which Rohan does not have.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G7-WORKBACK:r10-B",
        "description": "Chose Rohan won a medal",
        "rootCause": "Inverse Operation Not Used When Working Back — Read the school team rule as going from the team back to the medal; the rule says a medal leads to the team, and Rohan is not on it, so he has no medal.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G7-NUMLINE:r10-D",
        "description": "Chose Rohan did not get \\(90\\) marks, but he won a medal",
        "rootCause": "Number Line Reading Error — Split the chain after its first rule; a medal would put Rohan in the school team, so he cannot have won one.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "question": "A school quiz team of \\(3\\) is picked from \\(7\\) pupils. Dev and Esha refuse to be on it together. The order does not matter. How many teams are possible? List: Asha, Binu, Chitra, Dev, Esha, Farid, Gopal",
    "options": [
      {
        "text": "\\(35\\) teams",
        "correct": false,
        "feedback": "Chose \\(35\\) teams. Listed every team of \\(3\\) from the \\(7\\) pupils and ignored the rule; the \\(5\\) teams with both Dev and Esha must go, so \\(35 − 5 = 30\\) teams.",
        "misconceptionId": "G7-CONDITION:r11-A"
      },
      {
        "text": "\\(30\\) teams",
        "correct": true,
        "feedback": "Correct. List the teams of \\(3\\) from \\(7\\) pupils in an organised way: \\(15 + 10 + 6 + 3 + 1 = 35\\) teams. Dev and Esha are both on \\(5\\) of them, one of the \\(5\\) other pupils making the third, so \\(35 − 5 = 30\\) teams."
      },
      {
        "text": "\\(34\\) teams",
        "correct": false,
        "feedback": "Chose \\(34\\) teams. Took away only \\(1\\) team, the one of Dev and Esha alone; a team has \\(3\\) members, so each of the \\(5\\) other pupils can join them and \\(35 − 5 = 30\\) teams.",
        "misconceptionId": "G7-INCOMPLETE:r11-C"
      },
      {
        "text": "\\(20\\) teams",
        "correct": false,
        "feedback": "Chose \\(20\\) teams. Took away every team that has Dev (\\(15\\) teams), though a team with Dev and without Esha is allowed; only the teams with both go, so \\(35 − 5 = 30\\) teams.",
        "misconceptionId": "G7-REPEATRULE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing a committee when two pupils may not both serve.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONDITION:r11-A",
        "description": "Chose \\(35\\) teams",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Listed every team of \\(3\\) from the \\(7\\) pupils and ignored the rule; the \\(5\\) teams with both Dev and Esha must go, so \\(35 − 5 = 30\\) teams.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r11-C",
        "description": "Chose \\(34\\) teams",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only \\(1\\) team, the one of Dev and Esha alone; a team has \\(3\\) members, so each of the \\(5\\) other pupils can join them and \\(35 − 5 = 30\\) teams.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-REPEATRULE:r11-D",
        "description": "Chose \\(20\\) teams",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Took away every team that has Dev (\\(15\\) teams), though a team with Dev and without Esha is allowed; only the teams with both go, so \\(35 − 5 = 30\\) teams.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "question": "Meena spins a spinner with \\(4\\) equal sections and then one with \\(3\\) equal sections numbered \\(1\\) to \\(3\\). Use the clues to find the probability that the total is at least \\(6\\). Clues: \\(1\\)) The first spinner shows \\(4\\) different whole numbers from \\(1\\) to \\(5\\); \\(2\\)) The numbers on the first spinner add up to \\(11\\)",
    "options": [
      {
        "text": "\\(\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{4}\\). Used the first spinner as \\(1\\) to \\(4\\); those add to \\(10\\), not \\(11\\), so the missing number is \\(15 − 11 = 4\\) and the first spinner shows \\(1\\), \\(2\\), \\(3\\) and \\(5\\), which gives \\(4\\) of the \\(12\\) outcomes and \\(\\frac{1}{3}\\).",
        "misconceptionId": "G7-MISSINGPART:r12-A"
      },
      {
        "text": "\\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\). Counted the totals of \\(5\\) or more (\\(6\\) of the \\(12\\) outcomes); the question needs a total of at least \\(6\\), which leaves only \\(4\\) outcomes, so \\(\\frac{4}{12} = \\frac{1}{3}\\).",
        "misconceptionId": "G7-ATLEAST:r12-B"
      },
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\). Gave the probability that the total is \\(5\\) or less (\\(8\\) of \\(12\\) outcomes); the question asks for a total of at least \\(6\\), which is the other \\(4\\) outcomes, so \\(\\frac{1}{3}\\).",
        "misconceptionId": "G7-WRONGQ:r12-C"
      },
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": true,
        "feedback": "Correct. The numbers \\(1\\) to \\(5\\) add to \\(15\\), so the missing number is \\(15 − 11 = 4\\) and the first spinner shows \\(1\\), \\(2\\), \\(3\\) and \\(5\\). With the second spinner that is \\(4 × 3 = 12\\) outcomes. A total of at least \\(6\\) comes from \\(3\\) with \\(3\\), and from \\(5\\) with \\(1\\), \\(2\\) or \\(3\\), which is \\(4\\) outcomes, so the probability is \\(\\frac{4}{12} = \\frac{1}{3}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a clue that fixes the numbers on a spinner before the probability is counted.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MISSINGPART:r12-A",
        "description": "Chose \\(\\frac{1}{4}\\)",
        "rootCause": "Missing Part Found With the Wrong Operation — Used the first spinner as \\(1\\) to \\(4\\); those add to \\(10\\), not \\(11\\), so the missing number is \\(15 − 11 = 4\\) and the first spinner shows \\(1\\), \\(2\\), \\(3\\) and \\(5\\), which gives \\(4\\) of the \\(12\\) outcomes and \\(\\frac{1}{3}\\).",
        "remediation": "The missing part is the total take away the part you know; check by adding it back."
      },
      {
        "misconceptionId": "G7-ATLEAST:r12-B",
        "description": "Chose \\(\\frac{1}{2}\\)",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Counted the totals of \\(5\\) or more (\\(6\\) of the \\(12\\) outcomes); the question needs a total of at least \\(6\\), which leaves only \\(4\\) outcomes, so \\(\\frac{4}{12} = \\frac{1}{3}\\).",
        "remediation": "At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other."
      },
      {
        "misconceptionId": "G7-WRONGQ:r12-C",
        "description": "Chose \\(\\frac{2}{3}\\)",
        "rootCause": "Wrong Value Reported — Gave the probability that the total is \\(5\\) or less (\\(8\\) of \\(12\\) outcomes); the question asks for a total of at least \\(6\\), which is the other \\(4\\) outcomes, so \\(\\frac{1}{3}\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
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
  title: "Counting and Logic — Synthesis",
  subtitle: "Grade 7 · Level 3 · Synthesis",
  description: "Systematic listing and fence-posts, the rule of product with constraints, ordered and unordered selections, casework, complement and overlap, and deduction — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working back from a count to the missing value that made it, joining two ideas in one question, such as a condition on an arrangement, casework with a deduction, or a count set against a probability, and choosing the working that fits. Many join two, so write your working before you choose. It is untimed. In this chapter a way is one different result that is counted once, and a question may ask how many ways, routes, lists or arrangements there are. An organised list writes the cases down in a fixed pattern so that none is missed or repeated. Each question says whether the choices are in order or not in order: in order means that the same objects in a different order are different cases, and not in order means that only which objects are chosen matters. A route follows the roads shown from one place to another, and every road is one-way and is used only in the direction shown. A statement is always true when it holds in every case, and a counterexample is one case that shows a statement is not always true. Information is shown in lines. A List line names the objects, such as List: red, blue, green. A Listed line shows cases already written down, separated by commas. A Choices line gives the stages of a task and the number of choices at each stage, such as Choices: shirt 3, cap 2. A Table line shows rows, each its name, a dash and its cells, separated by semicolons, and a blank ☐ stands for one missing value. A Venn line gives the four regions of two overlapping groups: only the first, both, only the second, and neither. A Net line gives one-way roads between places, each such as A-B 3, a road from A to B that is 3 long; when the question asks only about routes, a road may be written without its length, such as A-B. A Grid line gives a street grid, such as Grid: 3 by 2, with 3 blocks across and 2 blocks up; a corner is written (x, y), counting x blocks across and y blocks up from the bottom-left corner (0, 0), and a blocked street is named by its two corners. A Clues line gives numbered clues, and Step lines show a working one line at a time. Where a question shows a map or a cube, a value that the question asks for is not printed on it. Where a rule is needed, the question gives it. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
