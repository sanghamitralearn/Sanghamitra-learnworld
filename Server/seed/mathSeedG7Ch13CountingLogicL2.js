// Counting and Logic — Grade 7, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch13-counting-logic-level-2.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch13CountingLogicL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-13-counting-logic";
const CHAPTER_NAME = "Counting and Logic";
const LEVEL = 2;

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
    "question": "A \\(33\\) m garden path has a lamp post at each end and one every \\(3\\) m. How many lamp posts are there?",
    "options": [
      {
        "text": "\\(11\\) posts",
        "correct": false,
        "feedback": "Chose \\(11\\) posts. Divided \\(33 ÷ 3 = 11\\), which counts the gaps; a post stands at the start as well, so there are \\(11 + 1 = 12\\) posts.",
        "misconceptionId": "G7-WORKBACK:w1-A"
      },
      {
        "text": "\\(13\\) posts",
        "correct": false,
        "feedback": "Chose \\(13\\) posts. Added a post at each end after counting the \\(11\\) gaps; the end posts are already counted, so there is only \\(1\\) more than the gaps and \\(11 + 1 = 12\\) posts.",
        "misconceptionId": "G7-COUNT:w1-B"
      },
      {
        "text": "\\(12\\) posts",
        "correct": true,
        "feedback": "Correct. The path splits into \\(33 ÷ 3 = 11\\) gaps, and a post at both ends means one more post than gaps, so \\(11 + 1 = 12\\) posts."
      },
      {
        "text": "\\(10\\) posts",
        "correct": false,
        "feedback": "Chose \\(10\\) posts. Took one away from the \\(11\\) gaps; a row with a post at both ends has one more post than gaps, so there are \\(11 + 1 = 12\\) posts.",
        "misconceptionId": "G7-OVERLAP:w1-D"
      }
    ],
    "retryHint": "Find how many \\(3\\) m gaps fit along the path, then think about the post at the start.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORKBACK:w1-A",
        "description": "Chose \\(11\\) posts",
        "rootCause": "Inverse Operation Not Used When Working Back — Divided \\(33 ÷ 3 = 11\\), which counts the gaps; a post stands at the start as well, so there are \\(11 + 1 = 12\\) posts.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G7-COUNT:w1-B",
        "description": "Chose \\(13\\) posts",
        "rootCause": "Counting Off-By-One — Added a post at each end after counting the \\(11\\) gaps; the end posts are already counted, so there is only \\(1\\) more than the gaps and \\(11 + 1 = 12\\) posts.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-OVERLAP:w1-D",
        "description": "Chose \\(10\\) posts",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took one away from the \\(11\\) gaps; a row with a post at both ends has one more post than gaps, so there are \\(11 + 1 = 12\\) posts.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "question": "A courtyard floor is \\(2\\) rows of \\(4\\) square slabs. How many squares of any size, with sides along the joins, can be seen?",
    "options": [
      {
        "text": "\\(11\\) squares",
        "correct": true,
        "feedback": "Correct. Split by size: \\(8\\) squares of side \\(1\\) and \\(3\\) squares of side \\(2\\) (they start in column \\(1\\), \\(2\\) or \\(3\\)), and none is in both cases, so \\(8 + 3 = 11\\) squares."
      },
      {
        "text": "\\(8\\) squares",
        "correct": false,
        "feedback": "Chose \\(8\\) squares. Counted only the \\(8\\) small slabs; squares made of \\(4\\) slabs count too, and there are \\(3\\) of them, so \\(8 + 3 = 11\\) squares.",
        "misconceptionId": "G7-COUNT:w2-B"
      },
      {
        "text": "\\(12\\) squares",
        "correct": false,
        "feedback": "Chose \\(12\\) squares. Counted \\(4\\) squares of side \\(2\\), one for each column; the last column has no column beside it, so there are only \\(3\\), and \\(8 + 3 = 11\\) squares.",
        "misconceptionId": "G7-COUNT:w2-C"
      },
      {
        "text": "\\(9\\) squares",
        "correct": false,
        "feedback": "Chose \\(9\\) squares. Added one big square to the \\(8\\) slabs; there are \\(3\\) squares of side \\(2\\) in the \\(4\\) columns, so \\(8 + 3 = 11\\) squares.",
        "misconceptionId": "G7-SQUARE:w2-D"
      }
    ],
    "retryHint": "Count the small squares first, then the squares that are \\(2\\) slabs wide.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:w2-B",
        "description": "Chose \\(8\\) squares",
        "rootCause": "Counting Off-By-One — Counted only the \\(8\\) small slabs; squares made of \\(4\\) slabs count too, and there are \\(3\\) of them, so \\(8 + 3 = 11\\) squares.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-COUNT:w2-C",
        "description": "Chose \\(12\\) squares",
        "rootCause": "Counting Off-By-One — Counted \\(4\\) squares of side \\(2\\), one for each column; the last column has no column beside it, so there are only \\(3\\), and \\(8 + 3 = 11\\) squares.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-SQUARE:w2-D",
        "description": "Chose \\(9\\) squares",
        "rootCause": "Square Number Confused — Added one big square to the \\(8\\) slabs; there are \\(3\\) squares of side \\(2\\) in the \\(4\\) columns, so \\(8 + 3 = 11\\) squares.",
        "remediation": "A square number is a number times itself, like 6 × 6 = 36; the two factors must be equal."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "question": "A birthday plan has one hall, one cake and one game. How many plans are there? Choices: hall \\(6\\), cake \\(2\\), game \\(4\\)",
    "options": [
      {
        "text": "\\(12\\) plans",
        "correct": false,
        "feedback": "Chose \\(12\\) plans. Added the \\(6\\) halls, \\(2\\) cakes and \\(4\\) games \\((6 + 2 + 4 = 12)\\); every hall goes with every cake and every game, so there are \\(6 × 2 × 4 = 48\\) plans.",
        "misconceptionId": "G7-PRODRULE:w3-A"
      },
      {
        "text": "\\(8\\) plans",
        "correct": false,
        "feedback": "Chose \\(8\\) plans. Left out the halls and counted only \\(2 × 4\\); each of those \\(8\\) can be in any of the \\(6\\) halls, so there are \\(6 × 2 × 4 = 48\\) plans.",
        "misconceptionId": "G7-COUNT:w3-B"
      },
      {
        "text": "\\(24\\) plans",
        "correct": false,
        "feedback": "Chose \\(24\\) plans. Left out the cakes and counted only \\(6 × 4\\); each of those \\(24\\) can have either of the \\(2\\) cakes, so there are \\(6 × 2 × 4 = 48\\) plans.",
        "misconceptionId": "G7-COUNT:w3-C"
      },
      {
        "text": "\\(48\\) plans",
        "correct": true,
        "feedback": "Correct. Each of the \\(6\\) halls goes with each of the \\(2\\) cakes, giving \\(12\\) pairs, and each pair goes with each of the \\(4\\) games, so there are \\(6 × 2 × 4 = 48\\) plans."
      }
    ],
    "retryHint": "Pick one hall, then write the cakes and games that can go with it, and count them.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PRODRULE:w3-A",
        "description": "Chose \\(12\\) plans",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(6\\) halls, \\(2\\) cakes and \\(4\\) games \\((6 + 2 + 4 = 12)\\); every hall goes with every cake and every game, so there are \\(6 × 2 × 4 = 48\\) plans.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G7-COUNT:w3-B",
        "description": "Chose \\(8\\) plans",
        "rootCause": "Counting Off-By-One — Left out the halls and counted only \\(2 × 4\\); each of those \\(8\\) can be in any of the \\(6\\) halls, so there are \\(6 × 2 × 4 = 48\\) plans.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-COUNT:w3-C",
        "description": "Chose \\(24\\) plans",
        "rootCause": "Counting Off-By-One — Left out the cakes and counted only \\(6 × 4\\); each of those \\(24\\) can have either of the \\(2\\) cakes, so there are \\(6 × 2 × 4 = 48\\) plans.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Deduction",
    "question": "A rule says: if a pupil is in the choir, then the pupil is in Class \\(7\\). Which statement says the same thing?",
    "options": [
      {
        "text": "If a pupil is in Class \\(7\\), then the pupil is in the choir",
        "correct": false,
        "feedback": "Chose If a pupil is in Class \\(7\\), then the pupil is in the choir. Turned the rule round; a pupil in Class \\(7\\) may not sing in the choir, so this says something different.",
        "misconceptionId": "G7-RULE:w4-A"
      },
      {
        "text": "If a pupil is not in Class \\(7\\), then the pupil is not in the choir",
        "correct": true,
        "feedback": "Correct. Every choir member is in Class \\(7\\), so a pupil who is not in Class \\(7\\) cannot be in the choir; this says the same thing as the rule."
      },
      {
        "text": "If a pupil is not in the choir, then the pupil is not in Class \\(7\\)",
        "correct": false,
        "feedback": "Chose If a pupil is not in the choir, then the pupil is not in Class \\(7\\). Kept the order and only made both parts negative; a pupil in Class \\(7\\) may still not be in the choir, so this fails.",
        "misconceptionId": "G7-OVERLAP:w4-C"
      },
      {
        "text": "If a pupil is not in Class \\(7\\), then the pupil is in the choir",
        "correct": false,
        "feedback": "Chose If a pupil is not in Class \\(7\\), then the pupil is in the choir. Made only the first part negative; a pupil who is not in Class \\(7\\) is not in the choir, so this says the opposite.",
        "misconceptionId": "G7-SIGN:w4-D"
      }
    ],
    "retryHint": "Ask what must be true of a pupil who is not in Class \\(7\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RULE:w4-A",
        "description": "Chose If a pupil is in Class \\(7\\), then the pupil is in the choir",
        "rootCause": "Sequence Rule Misread — Turned the rule round; a pupil in Class \\(7\\) may not sing in the choir, so this says something different.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G7-OVERLAP:w4-C",
        "description": "Chose If a pupil is not in the choir, then the pupil is not in Class \\(7\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Kept the order and only made both parts negative; a pupil in Class \\(7\\) may still not be in the choir, so this fails.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-SIGN:w4-D",
        "description": "Chose If a pupil is not in Class \\(7\\), then the pupil is in the choir",
        "rootCause": "Sign Error (Negative Numbers) — Made only the first part negative; a pupil who is not in Class \\(7\\) is not in the choir, so this says the opposite.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "question": "A quiz team of \\(3\\) is chosen from \\(5\\) pupils. Dev must be on the team. How many teams are possible? List: Dev, Esha, Farid, Gopal, Hema",
    "options": [
      {
        "text": "\\(10\\) teams",
        "correct": false,
        "feedback": "Chose \\(10\\) teams. Chose \\(3\\) from all \\(5\\) pupils \\((4 + 3 + 2 + 1 = 10)\\) and ignored the rule; Dev is on the team, so only \\(2\\) more come from the other \\(4\\): \\(3 + 2 + 1 = 6\\) teams.",
        "misconceptionId": "G7-CONDITION:w5-A"
      },
      {
        "text": "\\(12\\) teams",
        "correct": false,
        "feedback": "Chose \\(12\\) teams. Counted the \\(2\\) other members in order \\((4 × 3 = 12)\\); a team has no order, so each pair was counted twice and \\(12 ÷ 2 = 6\\) teams.",
        "misconceptionId": "G7-ORDERMATTERS:w5-B"
      },
      {
        "text": "\\(4\\) teams",
        "correct": false,
        "feedback": "Chose \\(4\\) teams. Counted the \\(4\\) pupils left, not the pairs of them; Dev needs \\(2\\) more members, so \\(3 + 2 + 1 = 6\\) teams.",
        "misconceptionId": "G7-COUNT:w5-C"
      },
      {
        "text": "\\(6\\) teams",
        "correct": true,
        "feedback": "Correct. Dev is on the team, so choose \\(2\\) more from the other \\(4\\) pupils: Esha pairs with \\(3\\) others, Farid with the \\(2\\) after, Gopal with Hema, so \\(3 + 2 + 1 = 6\\) teams."
      }
    ],
    "retryHint": "Put Dev on the team first, then list the pairs of the \\(4\\) other pupils in an organised way.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONDITION:w5-A",
        "description": "Chose \\(10\\) teams",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Chose \\(3\\) from all \\(5\\) pupils \\((4 + 3 + 2 + 1 = 10)\\) and ignored the rule; Dev is on the team, so only \\(2\\) more come from the other \\(4\\): \\(3 + 2 + 1 = 6\\) teams.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G7-ORDERMATTERS:w5-B",
        "description": "Chose \\(12\\) teams",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Counted the \\(2\\) other members in order \\((4 × 3 = 12)\\); a team has no order, so each pair was counted twice and \\(12 ÷ 2 = 6\\) teams.",
        "remediation": "Read whether order matters. If AB and BA are the same, count each pair once (divide ordered counts by 2). If order matters, count both."
      },
      {
        "misconceptionId": "G7-COUNT:w5-C",
        "description": "Chose \\(4\\) teams",
        "rootCause": "Counting Off-By-One — Counted the \\(4\\) pupils left, not the pairs of them; Dev needs \\(2\\) more members, so \\(3 + 2 + 1 = 6\\) teams.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "question": "The \\(9\\) pupils of a quiz team include \\(3\\) more boys than girls. A game is played by one boy against one girl. How many different games are possible?",
    "options": [
      {
        "text": "\\(20\\) games",
        "correct": false,
        "feedback": "Chose \\(20\\) games. Took \\(4\\) boys and \\(5\\) girls and ignored the clue; the boys are \\(3\\) more than the girls, so there are \\(6\\) boys and \\(3\\) girls and \\(6 × 3 = 18\\) games.",
        "misconceptionId": "G7-CONDITION:w6-A"
      },
      {
        "text": "\\(36\\) games",
        "correct": false,
        "feedback": "Chose \\(36\\) games. Counted every pair of the \\(9\\) pupils; a game needs one boy and one girl, so \\(6 × 3 = 18\\) games.",
        "misconceptionId": "G7-COUNT:w6-B"
      },
      {
        "text": "\\(18\\) games",
        "correct": true,
        "feedback": "Correct. Boys and girls make \\(9\\) and the boys are \\(3\\) more, so there are \\(6\\) boys and \\(3\\) girls; each boy can play each girl, so \\(6 × 3 = 18\\) games."
      },
      {
        "text": "\\(9\\) games",
        "correct": false,
        "feedback": "Chose \\(9\\) games. Added the \\(6\\) boys and the \\(3\\) girls; each boy can play each girl, so the counts multiply, \\(6 × 3 = 18\\) games.",
        "misconceptionId": "G7-PRODRULE:w6-D"
      }
    ],
    "retryHint": "Use the clue to find how many boys and how many girls there are before you count.",
    "backward": "No Stage 8 objective covers a deduction that fixes part of a count; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONDITION:w6-A",
        "description": "Chose \\(20\\) games",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Took \\(4\\) boys and \\(5\\) girls and ignored the clue; the boys are \\(3\\) more than the girls, so there are \\(6\\) boys and \\(3\\) girls and \\(6 × 3 = 18\\) games.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G7-COUNT:w6-B",
        "description": "Chose \\(36\\) games",
        "rootCause": "Counting Off-By-One — Counted every pair of the \\(9\\) pupils; a game needs one boy and one girl, so \\(6 × 3 = 18\\) games.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-PRODRULE:w6-D",
        "description": "Chose \\(9\\) games",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(6\\) boys and the \\(3\\) girls; each boy can play each girl, so the counts multiply, \\(6 × 3 = 18\\) games.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "question": "A password has two shapes. The second shape must differ from the first. How many passwords can be made from these shapes? List: star, moon, sun, cloud",
    "options": [
      {
        "text": "\\(12\\) passwords",
        "correct": true,
        "feedback": "Correct. The first shape has \\(4\\) choices; the second cannot match it, so it has \\(3\\), and there are \\(4 × 3 = 12\\) passwords."
      },
      {
        "text": "\\(7\\) passwords",
        "correct": false,
        "feedback": "Chose \\(7\\) passwords. Added the \\(4\\) choices and the \\(3\\) choices \\((4 + 3 = 7)\\); each first shape goes with each allowed second shape, so there are \\(4 × 3 = 12\\) passwords.",
        "misconceptionId": "G7-REPEATRULE:w7-B"
      },
      {
        "text": "\\(9\\) passwords",
        "correct": false,
        "feedback": "Chose \\(9\\) passwords. Took a shape away from both places \\((3 × 3 = 9)\\); the first shape keeps all \\(4\\) choices and only the second loses one, so there are \\(4 × 3 = 12\\) passwords.",
        "misconceptionId": "G7-OVERLAP:w7-C"
      },
      {
        "text": "\\(16\\) passwords",
        "correct": false,
        "feedback": "Chose \\(16\\) passwords. Let the second shape match the first, giving \\(4 × 4\\); the second shape must differ, so it has \\(3\\) choices and there are \\(4 × 3 = 12\\) passwords.",
        "misconceptionId": "G7-REPEATRULE:w7-D"
      }
    ],
    "retryHint": "Pick the first shape, then write the shapes that can come second, and count the pairs.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REPEATRULE:w7-B",
        "description": "Chose \\(7\\) passwords",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Added the \\(4\\) choices and the \\(3\\) choices \\((4 + 3 = 7)\\); each first shape goes with each allowed second shape, so there are \\(4 × 3 = 12\\) passwords.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G7-OVERLAP:w7-C",
        "description": "Chose \\(9\\) passwords",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took a shape away from both places \\((3 × 3 = 9)\\); the first shape keeps all \\(4\\) choices and only the second loses one, so there are \\(4 × 3 = 12\\) passwords.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-REPEATRULE:w7-D",
        "description": "Chose \\(16\\) passwords",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Let the second shape match the first, giving \\(4 × 4\\); the second shape must differ, so it has \\(3\\) choices and there are \\(4 × 3 = 12\\) passwords.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Deduction",
    "question": "Dev, Esha and Farid carry bags of \\(2\\), \\(5\\) and \\(8\\) kg, one each. Use the clues. Which statement is true? Clues: \\(1\\)) Dev's bag is heavier than Farid's; \\(2\\)) Esha's bag is the lightest",
    "options": [
      {
        "text": "Dev's bag weighs \\(5\\) kg",
        "correct": false,
        "feedback": "Chose Dev's bag weighs \\(5\\) kg. Dev's bag is heavier than Farid's, so it cannot be the middle one when Esha's is the lightest; Dev has \\(8\\) kg.",
        "misconceptionId": "G7-OTHER:w8-A"
      },
      {
        "text": "Farid's bag weighs \\(5\\) kg",
        "correct": true,
        "feedback": "Correct. Esha's bag is the lightest, \\(2\\) kg; Dev's is heavier than Farid's, so Dev has \\(8\\) kg and Farid has \\(5\\) kg."
      },
      {
        "text": "Farid's bag weighs \\(8\\) kg",
        "correct": false,
        "feedback": "Chose Farid's bag weighs \\(8\\) kg. Read clue \\(1\\) the wrong way round; Dev's bag is heavier than Farid's, so the \\(8\\) kg is Dev's and Farid has \\(5\\) kg.",
        "misconceptionId": "G7-CLUEREV:w8-C"
      },
      {
        "text": "Esha's bag weighs \\(5\\) kg",
        "correct": false,
        "feedback": "Chose Esha's bag weighs \\(5\\) kg. Left out clue \\(2\\); Esha's bag is the lightest, \\(2\\) kg, which leaves \\(5\\) kg for Farid.",
        "misconceptionId": "G7-CLUEREV:w8-D"
      }
    ],
    "retryHint": "Place the lightest bag first and then compare the other two.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:w8-A",
        "description": "Chose Dev's bag weighs \\(5\\) kg",
        "rootCause": "Not Yet Grouped (Grade 7) — Dev's bag is heavier than Farid's, so it cannot be the middle one when Esha's is the lightest; Dev has \\(8\\) kg.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-CLUEREV:w8-C",
        "description": "Chose Farid's bag weighs \\(8\\) kg",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read clue \\(1\\) the wrong way round; Dev's bag is heavier than Farid's, so the \\(8\\) kg is Dev's and Farid has \\(5\\) kg.",
        "remediation": "Use every clue, and read each comparison the right way round: \"A before B\" puts A first. Check the final answer against each clue."
      },
      {
        "misconceptionId": "G7-CLUEREV:w8-D",
        "description": "Chose Esha's bag weighs \\(5\\) kg",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Left out clue \\(2\\); Esha's bag is the lightest, \\(2\\) kg, which leaves \\(5\\) kg for Farid.",
        "remediation": "Use every clue, and read each comparison the right way round: \"A before B\" puts A first. Check the final answer against each clue."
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
    "question": "Meena picks two different tiles from a bag and adds their numbers. Writing the totals in a fixed order, how many different totals can she get? List: \\(1\\), \\(2\\), \\(4\\), \\(6\\), \\(7\\)",
    "options": [
      {
        "text": "\\(10\\) numbers",
        "correct": false,
        "feedback": "Chose \\(10\\) numbers. Counted all \\(10\\) pairs of tiles; the total \\(8\\) is made twice (\\(1 + 7\\) and \\(2 + 6\\)), so it is one total and there are \\(9\\) numbers.",
        "misconceptionId": "G7-PROBTOTAL:d1-A"
      },
      {
        "text": "\\(11\\) numbers",
        "correct": false,
        "feedback": "Chose \\(11\\) numbers. Counted every whole number from \\(3\\) to \\(13\\); the totals \\(4\\) and \\(12\\) cannot be made, so there are \\(9\\) numbers.",
        "misconceptionId": "G7-PROBTOTAL:d1-B"
      },
      {
        "text": "\\(9\\) numbers",
        "correct": true,
        "feedback": "Correct. In order the totals are \\(3\\), \\(5\\), \\(7\\), \\(8\\) (with tile \\(1\\)), \\(6\\), \\(8\\), \\(9\\) (with tile \\(2\\)), \\(10\\), \\(11\\) (with tile \\(4\\)) and \\(13\\) (with tile \\(6\\)); the total \\(8\\) appears twice, so there are \\(9\\) numbers."
      },
      {
        "text": "\\(8\\) numbers",
        "correct": false,
        "feedback": "Chose \\(8\\) numbers. Took out both totals of \\(8\\) because they repeat; a repeat is still one total that can be made, so it stays once and there are \\(9\\) numbers.",
        "misconceptionId": "G7-REPEATRULE:d1-D"
      }
    ],
    "backward": "Chapter 12 listing the outcomes of an experiment for writing every case in a fixed order.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:d1-A",
        "description": "Chose \\(10\\) numbers",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted all \\(10\\) pairs of tiles; the total \\(8\\) is made twice (\\(1 + 7\\) and \\(2 + 6\\)), so it is one total and there are \\(9\\) numbers.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d1-B",
        "description": "Chose \\(11\\) numbers",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted every whole number from \\(3\\) to \\(13\\); the totals \\(4\\) and \\(12\\) cannot be made, so there are \\(9\\) numbers.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-REPEATRULE:d1-D",
        "description": "Chose \\(8\\) numbers",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Took out both totals of \\(8\\) because they repeat; a repeat is still one total that can be made, so it stays once and there are \\(9\\) numbers.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "question": "In a class of \\(40\\) pupils, \\(31\\) play cricket and \\(28\\) play kabaddi. What is the least number of pupils who could play both?",
    "options": [
      {
        "text": "\\(59\\) pupils",
        "correct": false,
        "feedback": "Chose \\(59\\) pupils. Added the two groups \\((31 + 28 = 59)\\) and gave that as the overlap; \\(59\\) is \\(19\\) more than the \\(40\\) pupils, and those \\(19\\) are counted twice, so \\(59 − 40 = 19\\) pupils.",
        "misconceptionId": "G7-ORDERMATTERS:d2-A"
      },
      {
        "text": "\\(19\\) pupils",
        "correct": true,
        "feedback": "Correct. The two groups count \\(31 + 28 = 59\\) places for only \\(40\\) pupils, so at least \\(59 − 40 = 19\\) pupils are counted twice and play both; \\(19\\) is possible when every pupil plays a game."
      },
      {
        "text": "\\(21\\) pupils",
        "correct": false,
        "feedback": "Chose \\(21\\) pupils. Added the \\(9\\) pupils outside the cricket group and the \\(12\\) outside the kabaddi group \\((9 + 12 = 21)\\); those are pupils missing from a group, not pupils in both, and the least who play both is \\(31 + 28 − 40 = 19\\) pupils.",
        "misconceptionId": "G7-PRODRULE:d2-C"
      },
      {
        "text": "\\(28\\) pupils",
        "correct": false,
        "feedback": "Chose \\(28\\) pupils. Gave the greatest overlap, the smaller group; the least happens when as few as possible play both, \\(31 + 28 − 40 = 19\\) pupils.",
        "misconceptionId": "G7-BOUNDS:d2-D"
      }
    ],
    "backward": "No Stage 8 objective covers counting; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ORDERMATTERS:d2-A",
        "description": "Chose \\(59\\) pupils",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Added the two groups \\((31 + 28 = 59)\\) and gave that as the overlap; \\(59\\) is \\(19\\) more than the \\(40\\) pupils, and those \\(19\\) are counted twice, so \\(59 − 40 = 19\\) pupils.",
        "remediation": "Read whether order matters. If AB and BA are the same, count each pair once (divide ordered counts by 2). If order matters, count both."
      },
      {
        "misconceptionId": "G7-PRODRULE:d2-C",
        "description": "Chose \\(21\\) pupils",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(9\\) pupils outside the cricket group and the \\(12\\) outside the kabaddi group \\((9 + 12 = 21)\\); those are pupils missing from a group, not pupils in both, and the least who play both is \\(31 + 28 − 40 = 19\\) pupils.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G7-BOUNDS:d2-D",
        "description": "Chose \\(28\\) pupils",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Gave the greatest overlap, the smaller group; the least happens when as few as possible play both, \\(31 + 28 − 40 = 19\\) pupils.",
        "remediation": "Least overlap: the two totals added minus the whole group (or 0). Greatest overlap: the smaller group, unless another condition caps it."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "question": "A locker code has \\(3\\) digits, each from \\(0\\), \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), and digits may repeat. A code cannot begin with \\(0\\). How many codes are there?",
    "options": [
      {
        "text": "\\(216\\) codes",
        "correct": false,
        "feedback": "Chose \\(216\\) codes. Let the first digit be \\(0\\) as well \\((6 × 6 × 6)\\); the first digit has only \\(5\\) choices, so there are \\(5 × 6 × 6 = 180\\) codes.",
        "misconceptionId": "G7-INCOMPLETE:d3-A"
      },
      {
        "text": "\\(150\\) codes",
        "correct": false,
        "feedback": "Chose \\(150\\) codes. Took \\(0\\) away from the second digit too \\((5 × 5 × 6)\\); only the first digit cannot be \\(0\\), so there are \\(5 × 6 × 6 = 180\\) codes.",
        "misconceptionId": "G7-CONDITION:d3-B"
      },
      {
        "text": "\\(17\\) codes",
        "correct": false,
        "feedback": "Chose \\(17\\) codes. Added the \\(5\\), \\(6\\) and \\(6\\) choices \\((5 + 6 + 6 = 17)\\); the choices for the three places combine, so there are \\(5 × 6 × 6 = 180\\) codes.",
        "misconceptionId": "G7-PRODRULE:d3-C"
      },
      {
        "text": "\\(180\\) codes",
        "correct": true,
        "feedback": "Correct. The first digit has \\(5\\) choices (\\(1\\) to \\(5\\)), and the second and third digits have \\(6\\) choices each, so there are \\(5 × 6 × 6 = 180\\) codes."
      }
    ],
    "backward": "No Stage 8 objective covers counting a code with a condition; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d3-A",
        "description": "Chose \\(216\\) codes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Let the first digit be \\(0\\) as well \\((6 × 6 × 6)\\); the first digit has only \\(5\\) choices, so there are \\(5 × 6 × 6 = 180\\) codes.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-CONDITION:d3-B",
        "description": "Chose \\(150\\) codes",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Took \\(0\\) away from the second digit too \\((5 × 5 × 6)\\); only the first digit cannot be \\(0\\), so there are \\(5 × 6 × 6 = 180\\) codes.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G7-PRODRULE:d3-C",
        "description": "Chose \\(17\\) codes",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(5\\), \\(6\\) and \\(6\\) choices \\((5 + 6 + 6 = 17)\\); the choices for the three places combine, so there are \\(5 × 6 × 6 = 180\\) codes.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Deduction",
    "question": "Five teams each play every other team once, so there are \\(10\\) matches and no draws. The table shows each team's wins. How many wins do the Bulls have? Table: Columns wins; Lions — \\(4\\); Tigers — \\(3\\); Bulls — ☐; Hawks — \\(1\\); Eagles — \\(0\\)",
    "options": [
      {
        "text": "\\(2\\) wins",
        "correct": true,
        "feedback": "Correct. Each match has one winner, so the wins add up to \\(10\\); the other teams have \\(4 + 3 + 1 + 0 = 8\\), so the Bulls have \\(10 − 8 = 2\\) wins."
      },
      {
        "text": "\\(3\\) wins",
        "correct": false,
        "feedback": "Chose \\(3\\) wins. Left the Hawks' \\(1\\) win out of the sum (\\(4 + 3 + 0 = 7\\), and \\(10 − 7 = 3\\)); all four shown teams count, \\(4 + 3 + 1 + 0 = 8\\), and \\(10 − 8 = 2\\) wins.",
        "misconceptionId": "G7-OTHER:d4-B"
      },
      {
        "text": "\\(8\\) wins",
        "correct": false,
        "feedback": "Chose \\(8\\) wins. Added the wins that are shown \\((4 + 3 + 1 + 0 = 8)\\) and stopped; the \\(10\\) matches give \\(10\\) wins in all, so the Bulls have \\(10 − 8 = 2\\) wins.",
        "misconceptionId": "G7-OTHER:d4-C"
      },
      {
        "text": "\\(12\\) wins",
        "correct": false,
        "feedback": "Chose \\(12\\) wins. Counted a win for both teams in every match (\\(20\\) wins in all, \\(20 − 8 = 12\\)); each match has one winner, so \\(10 − 8 = 2\\) wins.",
        "misconceptionId": "G7-OVERLAP:d4-D"
      }
    ],
    "backward": "Chapter 11 reading a table, here a table of wins.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d4-B",
        "description": "Chose \\(3\\) wins",
        "rootCause": "Not Yet Grouped (Grade 7) — Left the Hawks' \\(1\\) win out of the sum (\\(4 + 3 + 0 = 7\\), and \\(10 − 7 = 3\\)); all four shown teams count, \\(4 + 3 + 1 + 0 = 8\\), and \\(10 − 8 = 2\\) wins.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OTHER:d4-C",
        "description": "Chose \\(8\\) wins",
        "rootCause": "Not Yet Grouped (Grade 7) — Added the wins that are shown \\((4 + 3 + 1 + 0 = 8)\\) and stopped; the \\(10\\) matches give \\(10\\) wins in all, so the Bulls have \\(10 − 8 = 2\\) wins.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OVERLAP:d4-D",
        "description": "Chose \\(12\\) wins",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Counted a win for both teams in every match (\\(20\\) wins in all, \\(20 − 8 = 12\\)); each match has one winner, so \\(10 − 8 = 2\\) wins.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "question": "A cricket club names a captain and then a vice-captain from \\(6\\) players. Swapping the two names gives a different order. How many orders are there? List: Asha, Binu, Chitra, Dev, Esha, Farid",
    "options": [
      {
        "text": "\\(15\\) orders",
        "correct": false,
        "feedback": "Chose \\(15\\) orders. Counted each pair of players once \\((6 × 5 ÷ 2 = 15)\\); the two jobs differ, so Asha then Binu and Binu then Asha are \\(2\\) orders and \\(15 × 2 = 30\\) orders.",
        "misconceptionId": "G7-COUNT:d5-A"
      },
      {
        "text": "\\(36\\) orders",
        "correct": false,
        "feedback": "Chose \\(36\\) orders. Let the same player be captain and vice-captain \\((6 × 6 = 36)\\); the vice-captain must be one of the other \\(5\\) players, so \\(6 × 5 = 30\\) orders.",
        "misconceptionId": "G7-OTHER:d5-B"
      },
      {
        "text": "\\(30\\) orders",
        "correct": true,
        "feedback": "Correct. Any of the \\(6\\) players can be captain, and then the vice-captain is one of the other \\(5\\) players, so \\(6 × 5 = 30\\) orders."
      },
      {
        "text": "\\(12\\) orders",
        "correct": false,
        "feedback": "Chose \\(12\\) orders. Added the \\(6\\) captains and the \\(6\\) vice-captains \\((6 + 6 = 12)\\); each captain goes with each of the \\(5\\) other players, so \\(6 × 5 = 30\\) orders.",
        "misconceptionId": "G7-PRODRULE:d5-D"
      }
    ],
    "backward": "No Stage 8 objective covers deciding whether order matters in a count; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d5-A",
        "description": "Chose \\(15\\) orders",
        "rootCause": "Counting Off-By-One — Counted each pair of players once \\((6 × 5 ÷ 2 = 15)\\); the two jobs differ, so Asha then Binu and Binu then Asha are \\(2\\) orders and \\(15 × 2 = 30\\) orders.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-OTHER:d5-B",
        "description": "Chose \\(36\\) orders",
        "rootCause": "Not Yet Grouped (Grade 7) — Let the same player be captain and vice-captain \\((6 × 6 = 36)\\); the vice-captain must be one of the other \\(5\\) players, so \\(6 × 5 = 30\\) orders.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-PRODRULE:d5-D",
        "description": "Chose \\(12\\) orders",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(6\\) captains and the \\(6\\) vice-captains \\((6 + 6 = 12)\\); each captain goes with each of the \\(5\\) other players, so \\(6 × 5 = 30\\) orders.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "question": "How many different prize boxes are possible, each holding one book and one pen? Two of the \\(6\\) books are puzzle books, one of the \\(4\\) pens is red, and a puzzle book never goes with the red pen. Choices: book \\(6\\), pen \\(4\\)",
    "options": [
      {
        "text": "\\(24\\) boxes",
        "correct": false,
        "feedback": "Chose \\(24\\) boxes. Multiplied \\(6 × 4\\) and ignored the rule; the \\(2\\) puzzle books cannot go with the red pen, so \\(24 − 2 = 22\\) boxes.",
        "misconceptionId": "G7-CONDITION:d6-A"
      },
      {
        "text": "\\(18\\) boxes",
        "correct": false,
        "feedback": "Chose \\(18\\) boxes. Took the red pen away from every book \\((6 × 3 = 18)\\); only the \\(2\\) puzzle books lose it, so \\(4 × 4 + 2 × 3 = 22\\) boxes.",
        "misconceptionId": "G7-INCOMPLETE:d6-B"
      },
      {
        "text": "\\(10\\) boxes",
        "correct": false,
        "feedback": "Chose \\(10\\) boxes. Added \\(6 + 4\\); each book goes with each allowed pen, so the counts multiply and the total is \\(22\\) boxes.",
        "misconceptionId": "G7-REPEATRULE:d6-C"
      },
      {
        "text": "\\(22\\) boxes",
        "correct": true,
        "feedback": "Correct. The \\(4\\) other books go with any of the \\(4\\) pens, \\(4 × 4 = 16\\) boxes, and the \\(2\\) puzzle books go with \\(3\\) pens, \\(2 × 3 = 6\\) boxes; \\(16 + 6 = 22\\) boxes, and \\(6 × 4 − 2 = 22\\) checks it."
      }
    ],
    "backward": "No Stage 8 objective covers casework checked by a product; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONDITION:d6-A",
        "description": "Chose \\(24\\) boxes",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Multiplied \\(6 × 4\\) and ignored the rule; the \\(2\\) puzzle books cannot go with the red pen, so \\(24 − 2 = 22\\) boxes.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d6-B",
        "description": "Chose \\(18\\) boxes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the red pen away from every book \\((6 × 3 = 18)\\); only the \\(2\\) puzzle books lose it, so \\(4 × 4 + 2 × 3 = 22\\) boxes.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-REPEATRULE:d6-C",
        "description": "Chose \\(10\\) boxes",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Added \\(6 + 4\\); each book goes with each allowed pen, so the counts multiply and the total is \\(22\\) boxes.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Systematic listing and fence-post",
    "question": "Asha counts the posts on a \\(24\\) m road with a post at each end and one every \\(6\\) m. Which line is the first mistake: the first line that is wrong, whether or not later lines follow from it? Step 1: \\(24 ÷ 6 = 4\\) gaps Step 2: \\(4 + 1 = 5\\) posts Step 3: There are \\(5\\) posts",
    "options": [
      {
        "text": "No step is wrong: There are \\(5\\) posts",
        "correct": true,
        "feedback": "Correct. Step 1 cuts \\(24\\) m into \\(24 ÷ 6 = 4\\) gaps, a post at both ends makes one more post than gaps so \\(4 + 1 = 5\\) posts, and the last line repeats that; every line is right."
      },
      {
        "text": "Step 1: \\(24 ÷ 6 = 4\\) gaps",
        "correct": false,
        "feedback": "Chose Step 1: \\(24 ÷ 6 = 4\\) gaps. Thought the gaps should be \\(24 − 6 = 18\\); cutting a road of \\(24\\) m into pieces of \\(6\\) m is a division, so \\(4\\) gaps is right.",
        "misconceptionId": "G7-RULE:d7-B"
      },
      {
        "text": "Step 3: There are \\(5\\) posts",
        "correct": false,
        "feedback": "Chose Step 3: There are \\(5\\) posts. Thought the answer should be the \\(4\\) gaps because the road is cut into \\(4\\) pieces; the question asks for posts, and \\(5\\) posts is right.",
        "misconceptionId": "G7-WRONGQ:d7-C"
      },
      {
        "text": "Step 2: \\(4 + 1 = 5\\) posts",
        "correct": false,
        "feedback": "Chose Step 2: \\(4 + 1 = 5\\) posts. Thought each gap holds one post, so the posts should equal the gaps; the first post stands before the first gap, so \\(4 + 1 = 5\\) is right.",
        "misconceptionId": "G7-RULE:d7-D"
      }
    ],
    "backward": "No Stage 8 objective covers checking a counting working line by line; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RULE:d7-B",
        "description": "Chose Step 1: \\(24 ÷ 6 = 4\\) gaps",
        "rootCause": "Sequence Rule Misread — Thought the gaps should be \\(24 − 6 = 18\\); cutting a road of \\(24\\) m into pieces of \\(6\\) m is a division, so \\(4\\) gaps is right.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G7-WRONGQ:d7-C",
        "description": "Chose Step 3: There are \\(5\\) posts",
        "rootCause": "Wrong Value Reported — Thought the answer should be the \\(4\\) gaps because the road is cut into \\(4\\) pieces; the question asks for posts, and \\(5\\) posts is right.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-RULE:d7-D",
        "description": "Chose Step 2: \\(4 + 1 = 5\\) posts",
        "rootCause": "Sequence Rule Misread — Thought each gap holds one post, so the posts should equal the gaps; the first post stands before the first gap, so \\(4 + 1 = 5\\) is right.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "question": "A class of \\(50\\) pupils: \\(35\\) can swim, \\(31\\) can cycle and \\(4\\) can do neither. How many can do both?",
    "options": [
      {
        "text": "\\(16\\) pupils",
        "correct": false,
        "feedback": "Chose \\(16\\) pupils. Took all \\(50\\) pupils as the ones who swim or cycle and forgot the \\(4\\) who do neither; only \\(46\\) pupils do at least one, so \\(35 + 31 − 46 = 20\\) pupils.",
        "misconceptionId": "G7-OVERLAP:d8-A"
      },
      {
        "text": "\\(20\\) pupils",
        "correct": true,
        "feedback": "Correct. \\(50 − 4 = 46\\) pupils do at least one of the two. Adding the groups counts the pupils who do both twice, so \\(35 + 31 − 46 = 20\\) pupils do both."
      },
      {
        "text": "\\(66\\) pupils",
        "correct": false,
        "feedback": "Chose \\(66\\) pupils. Added the swimmers and the cyclists \\((35 + 31 = 66)\\) and gave that as the overlap; a pupil who does both is counted twice there, so \\(66 − 46 = 20\\) pupils.",
        "misconceptionId": "G7-ORDERMATTERS:d8-C"
      },
      {
        "text": "\\(31\\) pupils",
        "correct": false,
        "feedback": "Chose \\(31\\) pupils. Gave the smaller group as the overlap; that is the most who could do both, and here the neither group fixes the overlap at \\(35 + 31 − 46 = 20\\) pupils.",
        "misconceptionId": "G7-BOUNDS:d8-D"
      }
    ],
    "backward": "No Stage 8 objective covers counting; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:d8-A",
        "description": "Chose \\(16\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took all \\(50\\) pupils as the ones who swim or cycle and forgot the \\(4\\) who do neither; only \\(46\\) pupils do at least one, so \\(35 + 31 − 46 = 20\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-ORDERMATTERS:d8-C",
        "description": "Chose \\(66\\) pupils",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Added the swimmers and the cyclists \\((35 + 31 = 66)\\) and gave that as the overlap; a pupil who does both is counted twice there, so \\(66 − 46 = 20\\) pupils.",
        "remediation": "Read whether order matters. If AB and BA are the same, count each pair once (divide ordered counts by 2). If order matters, count both."
      },
      {
        "misconceptionId": "G7-BOUNDS:d8-D",
        "description": "Chose \\(31\\) pupils",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Gave the smaller group as the overlap; that is the most who could do both, and here the neither group fixes the overlap at \\(35 + 31 − 46 = 20\\) pupils.",
        "remediation": "Least overlap: the two totals added minus the whole group (or 0). Greatest overlap: the smaller group, unless another condition caps it."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "question": "A thali is one bread, then one curry that goes with that bread, then one of \\(3\\) sweets. How many ways can a thali be made? Table: Columns curries; roti — \\(4\\); paratha — \\(3\\); naan — \\(3\\)",
    "options": [
      {
        "text": "\\(30\\) ways",
        "correct": true,
        "feedback": "Correct. Roti has \\(4\\) curries, paratha \\(3\\) and naan \\(3\\), so there are \\(4 + 3 + 3 = 10\\) bread-and-curry pairs; each pair goes with each of the \\(3\\) sweets, so there are \\(10 × 3 = 30\\) ways."
      },
      {
        "text": "\\(10\\) ways",
        "correct": false,
        "feedback": "Chose \\(10\\) ways. Counted the bread-and-curry pairs \\((4 + 3 + 3 = 10)\\) but left out the sweet; each pair goes with each of the \\(3\\) sweets, so there are \\(10 × 3 = 30\\) ways.",
        "misconceptionId": "G7-COUNT:d9-B"
      },
      {
        "text": "\\(36\\) ways",
        "correct": false,
        "feedback": "Chose \\(36\\) ways. Gave every bread the \\(4\\) curries of roti \\((3 × 4 × 3)\\); paratha and naan have \\(3\\) curries each, so the bread-and-curry pairs are \\(4 + 3 + 3 = 10\\) and there are \\(10 × 3 = 30\\) ways.",
        "misconceptionId": "G7-PAIRS:d9-C"
      },
      {
        "text": "\\(90\\) ways",
        "correct": false,
        "feedback": "Chose \\(90\\) ways. Let every bread go with all \\(10\\) curries \\((3 × 10 × 3)\\); each bread has only its own curries, so the pairs are \\(10\\) in all and there are \\(10 × 3 = 30\\) ways.",
        "misconceptionId": "G7-CASEWORK:d9-D"
      }
    ],
    "backward": "No Stage 8 objective covers counting a stage that depends on the first by cases; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d9-B",
        "description": "Chose \\(10\\) ways",
        "rootCause": "Counting Off-By-One — Counted the bread-and-curry pairs \\((4 + 3 + 3 = 10)\\) but left out the sweet; each pair goes with each of the \\(3\\) sweets, so there are \\(10 × 3 = 30\\) ways.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-PAIRS:d9-C",
        "description": "Chose \\(36\\) ways",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Gave every bread the \\(4\\) curries of roti \\((3 × 4 × 3)\\); paratha and naan have \\(3\\) curries each, so the bread-and-curry pairs are \\(4 + 3 + 3 = 10\\) and there are \\(10 × 3 = 30\\) ways.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G7-CASEWORK:d9-D",
        "description": "Chose \\(90\\) ways",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Let every bread go with all \\(10\\) curries \\((3 × 10 × 3)\\); each bread has only its own curries, so the pairs are \\(10\\) in all and there are \\(10 × 3 = 30\\) ways.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Deduction",
    "question": "Latha, Meena and Nikhil are aged \\(9\\), \\(11\\) and \\(13\\), one each. Use the clues. Which statement is true? Clues: \\(1\\)) Nikhil is not the oldest; \\(2\\)) Latha is older than Meena; \\(3\\)) Nikhil is older than Meena",
    "options": [
      {
        "text": "Nikhil is \\(13\\) years old",
        "correct": false,
        "feedback": "Chose Nikhil is \\(13\\) years old. Left out clue \\(1\\); Nikhil is not the oldest, so he cannot be \\(13\\).",
        "misconceptionId": "G7-CLUEREV:d10-A"
      },
      {
        "text": "Nikhil is \\(11\\) years old",
        "correct": true,
        "feedback": "Correct. Meena is younger than both Latha and Nikhil, so she is \\(9\\); Nikhil is not the oldest, so Latha is \\(13\\) and Nikhil is \\(11\\)."
      },
      {
        "text": "Latha is \\(11\\) years old",
        "correct": false,
        "feedback": "Chose Latha is \\(11\\) years old. Gave Latha the middle age; Nikhil is older than Meena and not the oldest, which puts Nikhil in the middle, so Latha is \\(13\\).",
        "misconceptionId": "G7-OTHER:d10-C"
      },
      {
        "text": "Meena is \\(11\\) years old",
        "correct": false,
        "feedback": "Chose Meena is \\(11\\) years old. Clues \\(2\\) and \\(3\\) make Meena younger than both Latha and Nikhil, so she has the youngest age, \\(9\\).",
        "misconceptionId": "G7-OVERLAP:d10-D"
      }
    ],
    "backward": "No Stage 8 objective covers solving a clue puzzle by elimination; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CLUEREV:d10-A",
        "description": "Chose Nikhil is \\(13\\) years old",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Left out clue \\(1\\); Nikhil is not the oldest, so he cannot be \\(13\\).",
        "remediation": "Use every clue, and read each comparison the right way round: \"A before B\" puts A first. Check the final answer against each clue."
      },
      {
        "misconceptionId": "G7-OTHER:d10-C",
        "description": "Chose Latha is \\(11\\) years old",
        "rootCause": "Not Yet Grouped (Grade 7) — Gave Latha the middle age; Nikhil is older than Meena and not the oldest, which puts Nikhil in the middle, so Latha is \\(13\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OVERLAP:d10-D",
        "description": "Chose Meena is \\(11\\) years old",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Clues \\(2\\) and \\(3\\) make Meena younger than both Latha and Nikhil, so she has the youngest age, \\(9\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "question": "A team of \\(3\\) is chosen from \\(7\\) pupils. Binu must not be on the team. The order does not matter. How many teams are possible? List: Asha, Binu, Chitra, Dev, Esha, Farid, Gopal",
    "options": [
      {
        "text": "\\(35\\) teams",
        "correct": false,
        "feedback": "Chose \\(35\\) teams. Chose \\(3\\) from all \\(7\\) pupils, which allows teams with Binu; the team comes from the other \\(6\\) pupils, so \\(10 + 6 + 3 + 1 = 20\\) teams.",
        "misconceptionId": "G7-COMPLEMENT:d11-A"
      },
      {
        "text": "\\(15\\) teams",
        "correct": false,
        "feedback": "Chose \\(15\\) teams. Counted the teams that do have Binu (Binu with \\(2\\) of the other \\(6\\) pupils, \\(5 + 4 + 3 + 2 + 1 = 15\\)); the teams without Binu are \\(20\\).",
        "misconceptionId": "G7-COUNT:d11-B"
      },
      {
        "text": "\\(120\\) teams",
        "correct": false,
        "feedback": "Chose \\(120\\) teams. Counted the \\(3\\) members in order \\((6 × 5 × 4 = 120)\\); a team has no order, so each team was counted \\(6\\) times and \\(120 ÷ 6 = 20\\) teams.",
        "misconceptionId": "G7-ORDERMATTERS:d11-C"
      },
      {
        "text": "\\(20\\) teams",
        "correct": true,
        "feedback": "Correct. Binu is left out, so choose \\(3\\) from the other \\(6\\) pupils. By the first pupil of the team in the list, Asha leads \\(10\\) teams, Chitra \\(6\\), Dev \\(3\\) and Esha \\(1\\), so \\(10 + 6 + 3 + 1 = 20\\) teams."
      }
    ],
    "backward": "No Stage 8 objective covers counting; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPLEMENT:d11-A",
        "description": "Chose \\(35\\) teams",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Chose \\(3\\) from all \\(7\\) pupils, which allows teams with Binu; the team comes from the other \\(6\\) pupils, so \\(10 + 6 + 3 + 1 = 20\\) teams.",
        "remediation": "\"At least one\" = all − none. Count the ones to leave out, then take them from the total; do not give the left-out count as the answer."
      },
      {
        "misconceptionId": "G7-COUNT:d11-B",
        "description": "Chose \\(15\\) teams",
        "rootCause": "Counting Off-By-One — Counted the teams that do have Binu (Binu with \\(2\\) of the other \\(6\\) pupils, \\(5 + 4 + 3 + 2 + 1 = 15\\)); the teams without Binu are \\(20\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-ORDERMATTERS:d11-C",
        "description": "Chose \\(120\\) teams",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Counted the \\(3\\) members in order \\((6 × 5 × 4 = 120)\\); a team has no order, so each team was counted \\(6\\) times and \\(120 ÷ 6 = 20\\) teams.",
        "remediation": "Read whether order matters. If AB and BA are the same, count each pair once (divide ordered counts by 2). If order matters, count both."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "question": "A spinner with \\(3\\) equal sections numbered \\(1\\) to \\(3\\) is spun and a die is rolled. Find the probability that the product is even.",
    "options": [
      {
        "text": "\\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\). Looked only at the die, \\(3\\) even faces of \\(6\\); the spinner showing \\(2\\) also makes the product even whatever the die shows, so \\(12\\) of the \\(18\\) outcomes are even and the probability is \\(\\frac{2}{3}\\).",
        "misconceptionId": "G7-INCOMPLETE:d12-A"
      },
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\). Found the probability that the product is odd (\\(6\\) of \\(18\\)); the question asks for even, which is the other \\(12\\) outcomes, so \\(\\frac{12}{18} = \\frac{2}{3}\\).",
        "misconceptionId": "G7-WRONGQ:d12-B"
      },
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": true,
        "feedback": "Correct. The spinner and the die give \\(3 × 6 = 18\\) outcomes. The product is odd only when both numbers are odd, \\(2 × 3 = 6\\) outcomes, so \\(18 − 6 = 12\\) outcomes are even and the probability is \\(\\frac{12}{18} = \\frac{2}{3}\\)."
      },
      {
        "text": "\\(\\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6}\\). Added the \\(6\\) outcomes where the spinner is even and the \\(9\\) where the die is even \\((15)\\); the \\(3\\) outcomes with both even are counted twice, so \\(12\\) outcomes and \\(\\frac{12}{18} = \\frac{2}{3}\\).",
        "misconceptionId": "G7-ORDERMATTERS:d12-D"
      }
    ],
    "backward": "Chapter 12 probability from a list of equally likely outcomes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d12-A",
        "description": "Chose \\(\\frac{1}{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Looked only at the die, \\(3\\) even faces of \\(6\\); the spinner showing \\(2\\) also makes the product even whatever the die shows, so \\(12\\) of the \\(18\\) outcomes are even and the probability is \\(\\frac{2}{3}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-WRONGQ:d12-B",
        "description": "Chose \\(\\frac{1}{3}\\)",
        "rootCause": "Wrong Value Reported — Found the probability that the product is odd (\\(6\\) of \\(18\\)); the question asks for even, which is the other \\(12\\) outcomes, so \\(\\frac{12}{18} = \\frac{2}{3}\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-ORDERMATTERS:d12-D",
        "description": "Chose \\(\\frac{5}{6}\\)",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Added the \\(6\\) outcomes where the spinner is even and the \\(9\\) where the die is even \\((15)\\); the \\(3\\) outcomes with both even are counted twice, so \\(12\\) outcomes and \\(\\frac{12}{18} = \\frac{2}{3}\\).",
        "remediation": "Read whether order matters. If AB and BA are the same, count each pair once (divide ordered counts by 2). If order matters, count both."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Systematic listing and fence-post",
    "question": "Ravi writes every number with tens digit \\(1\\), \\(2\\) or \\(3\\) and units digit \\(1\\), \\(2\\), \\(3\\) or \\(4\\). How many different numbers are missing from his list? Listed: \\(11\\), \\(12\\), \\(14\\), \\(21\\), \\(22\\), \\(22\\), \\(24\\), \\(31\\), \\(33\\), \\(34\\)",
    "options": [
      {
        "text": "\\(2\\) numbers",
        "correct": false,
        "feedback": "Chose \\(2\\) numbers. Took the \\(10\\) entries to be \\(10\\) different numbers, so \\(12 − 10 = 2\\); the entry \\(22\\) is written twice, so only \\(9\\) different numbers are there and \\(12 − 9 = 3\\) are missing.",
        "misconceptionId": "G7-INCOMPLETE:d13-A"
      },
      {
        "text": "\\(9\\) numbers",
        "correct": false,
        "feedback": "Chose \\(9\\) numbers. Counted the different numbers he did write; the question asks for those left out, \\(13\\), \\(23\\) and \\(32\\), which is \\(3\\) numbers.",
        "misconceptionId": "G7-WRONGQ:d13-B"
      },
      {
        "text": "\\(12\\) numbers",
        "correct": false,
        "feedback": "Chose \\(12\\) numbers. Gave the size of the full list; he wrote \\(9\\) of the \\(12\\) different numbers, so \\(12 − 9 = 3\\) numbers are missing.",
        "misconceptionId": "G7-OTHER:d13-C"
      },
      {
        "text": "\\(3\\) numbers",
        "correct": true,
        "feedback": "Correct. Three tens digits with four units digits give \\(12\\) numbers. The list has \\(10\\) entries, but \\(22\\) is written twice, so only \\(9\\) different numbers are there and \\(12 − 9 = 3\\) are missing: \\(13\\), \\(23\\) and \\(32\\)."
      }
    ],
    "backward": "No Stage 8 objective covers finding the missing cases in a list; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d13-A",
        "description": "Chose \\(2\\) numbers",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the \\(10\\) entries to be \\(10\\) different numbers, so \\(12 − 10 = 2\\); the entry \\(22\\) is written twice, so only \\(9\\) different numbers are there and \\(12 − 9 = 3\\) are missing.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-WRONGQ:d13-B",
        "description": "Chose \\(9\\) numbers",
        "rootCause": "Wrong Value Reported — Counted the different numbers he did write; the question asks for those left out, \\(13\\), \\(23\\) and \\(32\\), which is \\(3\\) numbers.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-OTHER:d13-C",
        "description": "Chose \\(12\\) numbers",
        "rootCause": "Not Yet Grouped (Grade 7) — Gave the size of the full list; he wrote \\(9\\) of the \\(12\\) different numbers, so \\(12 − 9 = 3\\) numbers are missing.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "question": "Triangles are drawn with all three corners at corners of a cube and all three on one face. How many such triangles are there?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"54 54 58.44499999999999 62.443\" width=\"175\" height=\"187\" role=\"img\" aria-label=\"A solid with square faces of one size, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with square faces of one size, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<line class=\"edge-hidden\" x1=\"77\" y1=\"90.814\" x2=\"106.445\" y2=\"97.999\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"77\" y1=\"90.814\" x2=\"60\" y2=\"103.258\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"77\" y1=\"90.814\" x2=\"77\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"106.445\" y1=\"97.999\" x2=\"89.445\" y2=\"110.443\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"106.445\" y1=\"97.999\" x2=\"106.445\" y2=\"67.185\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"89.445\" y1=\"110.443\" x2=\"60\" y2=\"103.258\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"89.445\" y1=\"110.443\" x2=\"89.445\" y2=\"79.628\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"103.258\" x2=\"60\" y2=\"72.444\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"77\" y1=\"60\" x2=\"106.445\" y2=\"67.185\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"77\" y1=\"60\" x2=\"60\" y2=\"72.444\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"106.445\" y1=\"67.185\" x2=\"89.445\" y2=\"79.628\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"89.445\" y1=\"79.628\" x2=\"60\" y2=\"72.444\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(12\\) triangles",
        "correct": false,
        "feedback": "Chose \\(12\\) triangles. Drew one diagonal on each face, which gives \\(2\\) triangles per face \\((2 × 6 = 12)\\); leaving out each corner of a face in turn gives \\(4\\) triangles per face, so \\(4 × 6 = 24\\) triangles.",
        "misconceptionId": "G7-INCOMPLETE:d14-A"
      },
      {
        "text": "\\(18\\) triangles",
        "correct": false,
        "feedback": "Chose \\(18\\) triangles. Took \\(3\\) triangles on each face, as if only \\(3\\) of its \\(4\\) corners could be left out; any of the \\(4\\) corners can be left out, so each face gives \\(4\\) triangles and \\(4 × 6 = 24\\) triangles.",
        "misconceptionId": "G7-MUSTMAY:d14-B"
      },
      {
        "text": "\\(24\\) triangles",
        "correct": true,
        "feedback": "Correct. Leaving out one corner of a face leaves \\(3\\) corners that make a triangle, so each face gives \\(4\\) triangles; two faces never give the same triangle, so \\(4 × 6 = 24\\) triangles."
      },
      {
        "text": "\\(56\\) triangles",
        "correct": false,
        "feedback": "Chose \\(56\\) triangles. Counted every way to take three of the \\(8\\) corners; some of those have corners that do not lie on one face, and only the \\(4\\) per face count, so \\(4 × 6 = 24\\) triangles.",
        "misconceptionId": "G7-COUNT:d14-D"
      }
    ],
    "backward": "Chapter 8 the cube and its edges, faces and corners.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d14-A",
        "description": "Chose \\(12\\) triangles",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Drew one diagonal on each face, which gives \\(2\\) triangles per face \\((2 × 6 = 12)\\); leaving out each corner of a face in turn gives \\(4\\) triangles per face, so \\(4 × 6 = 24\\) triangles.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-MUSTMAY:d14-B",
        "description": "Chose \\(18\\) triangles",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — Took \\(3\\) triangles on each face, as if only \\(3\\) of its \\(4\\) corners could be left out; any of the \\(4\\) corners can be left out, so each face gives \\(4\\) triangles and \\(4 × 6 = 24\\) triangles.",
        "remediation": "A statement must be true only if every case that fits the facts makes it true. If one allowed case breaks it, it only may be true."
      },
      {
        "misconceptionId": "G7-COUNT:d14-D",
        "description": "Chose \\(56\\) triangles",
        "rootCause": "Counting Off-By-One — Counted every way to take three of the \\(8\\) corners; some of those have corners that do not lie on one face, and only the \\(4\\) per face count, so \\(4 × 6 = 24\\) triangles.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "question": "A code has \\(3\\) letters and begins with a vowel. Letters may repeat. How many codes can be made from these letters? List: A, E, N, R, S",
    "options": [
      {
        "text": "\\(50\\) codes",
        "correct": true,
        "feedback": "Correct. The first letter is A or E, \\(2\\) choices; each of the other two letters can be any of the \\(5\\), so there are \\(2 × 5 × 5 = 50\\) codes."
      },
      {
        "text": "\\(12\\) codes",
        "correct": false,
        "feedback": "Chose \\(12\\) codes. Added the \\(2\\), \\(5\\) and \\(5\\) choices \\((2 + 5 + 5 = 12)\\); the choices for the three places combine, so there are \\(2 × 5 × 5 = 50\\) codes.",
        "misconceptionId": "G7-PRODRULE:d15-B"
      },
      {
        "text": "\\(40\\) codes",
        "correct": false,
        "feedback": "Chose \\(40\\) codes. Took a letter away from the last place as if letters could not repeat \\((2 × 5 × 4)\\); letters may repeat, so the last place keeps all \\(5\\) choices and there are \\(2 × 5 × 5 = 50\\) codes.",
        "misconceptionId": "G7-REPEATRULE:d15-C"
      },
      {
        "text": "\\(125\\) codes",
        "correct": false,
        "feedback": "Chose \\(125\\) codes. Let the first letter be any of the \\(5\\) letters \\((5 × 5 × 5)\\); it must be a vowel, A or E, so there are \\(2 × 5 × 5 = 50\\) codes.",
        "misconceptionId": "G7-OTHER:d15-D"
      }
    ],
    "backward": "No Stage 8 objective covers counting a code with a condition; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PRODRULE:d15-B",
        "description": "Chose \\(12\\) codes",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(2\\), \\(5\\) and \\(5\\) choices \\((2 + 5 + 5 = 12)\\); the choices for the three places combine, so there are \\(2 × 5 × 5 = 50\\) codes.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G7-REPEATRULE:d15-C",
        "description": "Chose \\(40\\) codes",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Took a letter away from the last place as if letters could not repeat \\((2 × 5 × 4)\\); letters may repeat, so the last place keeps all \\(5\\) choices and there are \\(2 × 5 × 5 = 50\\) codes.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G7-OTHER:d15-D",
        "description": "Chose \\(125\\) codes",
        "rootCause": "Not Yet Grouped (Grade 7) — Let the first letter be any of the \\(5\\) letters \\((5 × 5 × 5)\\); it must be a vowel, A or E, so there are \\(2 × 5 × 5 = 50\\) codes.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Deduction",
    "question": "Which condition is enough to be sure that a whole number is a multiple of \\(6\\)?",
    "options": [
      {
        "text": "It is a multiple of \\(3\\)",
        "correct": false,
        "feedback": "Chose It is a multiple of \\(3\\). A multiple of \\(6\\) must be a multiple of \\(3\\), but that is not enough; \\(9\\) is a multiple of \\(3\\) and not a multiple of \\(6\\).",
        "misconceptionId": "G7-MULTIPLES:d16-A"
      },
      {
        "text": "It is a multiple of \\(12\\)",
        "correct": true,
        "feedback": "Correct. A multiple of \\(12\\) is twice a multiple of \\(6\\), so it is a multiple of \\(6\\) every time, which is enough."
      },
      {
        "text": "It is even",
        "correct": false,
        "feedback": "Chose It is even. A multiple of \\(6\\) must be even, but that is not enough; \\(4\\) is even and not a multiple of \\(6\\).",
        "misconceptionId": "G7-PARITY:d16-C"
      },
      {
        "text": "It ends in \\(6\\)",
        "correct": false,
        "feedback": "Chose It ends in \\(6\\). \\(6\\) itself works, but \\(16\\) ends in \\(6\\) and is not a multiple of \\(6\\), so this is not enough.",
        "misconceptionId": "G7-MULTIPLES:d16-D"
      }
    ],
    "backward": "No Stage 8 objective covers telling a needed condition from an enough one; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MULTIPLES:d16-A",
        "description": "Chose It is a multiple of \\(3\\)",
        "rootCause": "Multiple Missed When Counting in a Table — A multiple of \\(6\\) must be a multiple of \\(3\\), but that is not enough; \\(9\\) is a multiple of \\(3\\) and not a multiple of \\(6\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G7-PARITY:d16-C",
        "description": "Chose It is even",
        "rootCause": "Odd or Even Judged by the Wrong Digit — A multiple of \\(6\\) must be even, but that is not enough; \\(4\\) is even and not a multiple of \\(6\\).",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G7-MULTIPLES:d16-D",
        "description": "Chose It ends in \\(6\\)",
        "rootCause": "Multiple Missed When Counting in a Table — \\(6\\) itself works, but \\(16\\) ends in \\(6\\) and is not a multiple of \\(6\\), so this is not enough.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "question": "Five flags hang in a row on a rope. The red flag must hang first. How many arrangements are possible? List: red, blue, green, white, yellow",
    "options": [
      {
        "text": "\\(16\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(16\\) arrangements. Gave \\(4\\) choices to each of two places \\((4 × 4 = 16)\\); a flag used once cannot hang again, so the choices fall \\(4\\), \\(3\\), \\(2\\), \\(1\\) and \\(4 × 3 × 2 × 1 = 24\\) arrangements.",
        "misconceptionId": "G7-WORKBACK:d17-A"
      },
      {
        "text": "\\(120\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(120\\) arrangements. Counted all \\(5\\) flags in any order \\((5 × 4 × 3 × 2 × 1 = 120)\\) and ignored the rule; red is fixed first, so the other \\(4\\) flags give \\(4 × 3 × 2 × 1 = 24\\) arrangements.",
        "misconceptionId": "G7-CONDITION:d17-B"
      },
      {
        "text": "\\(96\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(96\\) arrangements. Counted the arrangements with red not first \\((120 − 24 = 96)\\); the question asks for red first, which fixes red and arranges the other \\(4\\) flags: \\(24\\) arrangements.",
        "misconceptionId": "G7-WRONGQ:d17-C"
      },
      {
        "text": "\\(24\\) arrangements",
        "correct": true,
        "feedback": "Correct. The red flag is fixed in the first place, so the other \\(4\\) flags fill the \\(4\\) places left: \\(4\\) choices, then \\(3\\), then \\(2\\), then \\(1\\), so \\(4 × 3 × 2 × 1 = 24\\) arrangements."
      }
    ],
    "backward": "No Stage 8 objective covers counting; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORKBACK:d17-A",
        "description": "Chose \\(16\\) arrangements",
        "rootCause": "Inverse Operation Not Used When Working Back — Gave \\(4\\) choices to each of two places \\((4 × 4 = 16)\\); a flag used once cannot hang again, so the choices fall \\(4\\), \\(3\\), \\(2\\), \\(1\\) and \\(4 × 3 × 2 × 1 = 24\\) arrangements.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G7-CONDITION:d17-B",
        "description": "Chose \\(120\\) arrangements",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted all \\(5\\) flags in any order \\((5 × 4 × 3 × 2 × 1 = 120)\\) and ignored the rule; red is fixed first, so the other \\(4\\) flags give \\(4 × 3 × 2 × 1 = 24\\) arrangements.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G7-WRONGQ:d17-C",
        "description": "Chose \\(96\\) arrangements",
        "rootCause": "Wrong Value Reported — Counted the arrangements with red not first \\((120 − 24 = 96)\\); the question asks for red first, which fixes red and arranges the other \\(4\\) flags: \\(24\\) arrangements.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "question": "A coin is tossed and a die is rolled. Find the probability of a tail or a six (either one, or both).",
    "options": [
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\). Added the \\(6\\) outcomes with a tail and the \\(2\\) outcomes with a six (\\(8\\) of \\(12\\)); T6 is in both counts and counts once, so \\(7\\) outcomes and \\(\\frac{7}{12}\\).",
        "misconceptionId": "G7-PRODRULE:d18-A"
      },
      {
        "text": "\\(\\frac{7}{12}\\)",
        "correct": true,
        "feedback": "Correct. The coin and the die give \\(2 × 6 = 12\\) outcomes. A tail gives \\(6\\) outcomes and the six with a head adds H6, so \\(6 + 1 = 7\\) outcomes and the probability is \\(\\frac{7}{12}\\)."
      },
      {
        "text": "\\(\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{12}\\). Counted the outcomes that are a head and not a six (\\(5\\) of \\(12\\)); a tail or a six is the other \\(7\\) outcomes, so \\(\\frac{7}{12}\\).",
        "misconceptionId": "G7-COUNT:d18-C"
      },
      {
        "text": "\\(\\frac{1}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{12}\\). Found only the outcome that is both a tail and a six; the question asks for either, which is \\(7\\) of the \\(12\\) outcomes, so \\(\\frac{7}{12}\\).",
        "misconceptionId": "G7-WRONGQ:d18-D"
      }
    ],
    "backward": "Chapter 12 probability from a list of equally likely outcomes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PRODRULE:d18-A",
        "description": "Chose \\(\\frac{2}{3}\\)",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(6\\) outcomes with a tail and the \\(2\\) outcomes with a six (\\(8\\) of \\(12\\)); T6 is in both counts and counts once, so \\(7\\) outcomes and \\(\\frac{7}{12}\\).",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G7-COUNT:d18-C",
        "description": "Chose \\(\\frac{5}{12}\\)",
        "rootCause": "Counting Off-By-One — Counted the outcomes that are a head and not a six (\\(5\\) of \\(12\\)); a tail or a six is the other \\(7\\) outcomes, so \\(\\frac{7}{12}\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-WRONGQ:d18-D",
        "description": "Chose \\(\\frac{1}{12}\\)",
        "rootCause": "Wrong Value Reported — Found only the outcome that is both a tail and a six; the question asks for either, which is \\(7\\) of the \\(12\\) outcomes, so \\(\\frac{7}{12}\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Systematic listing and fence-post",
    "question": "Meena walks from the bottom-left corner to the top-right corner of a street grid, moving only right or up. One street is closed. How many paths can she take? Grid: \\(3\\) by \\(2\\); blocked \\((1\\,1)\\)-\\((1\\,2)\\)<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"22 12 118 90\" width=\"189\" height=\"144\" role=\"img\" aria-label=\"A coordinate grid with x from 0 to 3 and y from 0 to 2; one square is one unit; the axes are not numbered; the streets are drawn; the closed street is drawn as a red dashed line with a cross.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from 0 to 3 and y from 0 to 2; one square is one unit; the axes are not numbered; the streets are drawn.</title>\n<line class=\"segment\" x1=\"34\" y1=\"90\" x2=\"62\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"34\" y1=\"90\" x2=\"34\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"90\" x2=\"90\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"90\" x2=\"62\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"90\" x2=\"118\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"90\" x2=\"90\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"118\" y1=\"90\" x2=\"118\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"34\" y1=\"62\" x2=\"62\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"34\" y1=\"62\" x2=\"34\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"62\" x2=\"90\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"62\" x2=\"118\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"62\" x2=\"90\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"118\" y1=\"62\" x2=\"118\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"34\" y1=\"34\" x2=\"62\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"34\" x2=\"90\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"34\" x2=\"118\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"closed\" x1=\"62\" y1=\"62\" x2=\"62\" y2=\"34\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-dasharray=\"5 4\"/>\n<path class=\"closed-x\" d=\"M57 43 L67 53 M67 43 L57 53\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"34\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-B\" cx=\"62\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-C\" cx=\"90\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-D\" cx=\"118\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-E\" cx=\"34\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-F\" cx=\"62\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-G\" cx=\"90\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-H\" cx=\"118\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-I\" cx=\"34\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-J\" cx=\"62\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-K\" cx=\"90\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-L\" cx=\"118\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(8\\) paths",
        "correct": true,
        "feedback": "Correct. The whole grid has \\(10\\) paths. There are \\(2\\) ways to reach the lower end of the closed street and then only one way on to the top-right corner, so \\(2\\) paths use it and \\(10 − 2 = 8\\) paths."
      },
      {
        "text": "\\(6\\) paths",
        "correct": false,
        "feedback": "Chose \\(6\\) paths. Multiplied the sides \\(3 × 2\\); the paths are the different routes along the streets, and without the closure there are \\(10\\) of them, so with it \\(10 − 2 = 8\\) paths.",
        "misconceptionId": "G7-PATHS:d19-B"
      },
      {
        "text": "\\(10\\) paths",
        "correct": false,
        "feedback": "Chose \\(10\\) paths. Counted the paths of the whole grid and ignored the closed street; \\(2\\) of those \\(10\\) paths use it, so \\(10 − 2 = 8\\) paths remain.",
        "misconceptionId": "G7-CONDITION:d19-C"
      },
      {
        "text": "\\(5\\) paths",
        "correct": false,
        "feedback": "Chose \\(5\\) paths. Added the sides \\(3 + 2\\); that is the number of blocks in one path, not the number of paths, and the grid gives \\(10 − 2 = 8\\) paths.",
        "misconceptionId": "G7-WRONGQ:d19-D"
      }
    ],
    "backward": "No Stage 8 objective covers counting the paths on a street grid; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PATHS:d19-B",
        "description": "Chose \\(6\\) paths",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Multiplied the sides \\(3 × 2\\); the paths are the different routes along the streets, and without the closure there are \\(10\\) of them, so with it \\(10 − 2 = 8\\) paths.",
        "remediation": "List paths systematically: count every path, subtract those through a blocked point, and add back any path removed twice. For shortest routes, total every route."
      },
      {
        "misconceptionId": "G7-CONDITION:d19-C",
        "description": "Chose \\(10\\) paths",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted the paths of the whole grid and ignored the closed street; \\(2\\) of those \\(10\\) paths use it, so \\(10 − 2 = 8\\) paths remain.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G7-WRONGQ:d19-D",
        "description": "Chose \\(5\\) paths",
        "rootCause": "Wrong Value Reported — Added the sides \\(3 + 2\\); that is the number of blocks in one path, not the number of paths, and the grid gives \\(10 − 2 = 8\\) paths.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "question": "A one-way road network joins \\(6\\) villages. How many routes go from village A to village F? Net: A-B, A-C, B-C, B-D, C-D, C-E, C-F, D-F, E-F<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"13 1 220 179\" width=\"352\" height=\"286\" role=\"img\" aria-label=\"A coordinate grid with x from 0 to 6 and y from 0 to 4; one square is one unit; the axes are not numbered; point A is marked; point B is marked; point C is marked; point D is marked; point E is marked; point F is marked; segment AB is drawn; segment AC is drawn; segment BC is drawn; segment BD is drawn; segment CD is drawn; segment CE is drawn; segment CF is drawn; segment DF is drawn; segment EF is drawn; an arrow on each road shows the one direction it can be used.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from 0 to 6 and y from 0 to 4; one square is one unit; the axes are not numbered; point A is marked; point B is marked; point C is marked; point D is marked; point E is marked; point F is marked; segment AB is drawn; segment AC is drawn; segment BC is drawn; segment BD is drawn; segment CD is drawn; segment CE is drawn; segment CF is drawn; segment DF is drawn; segment EF is drawn.</title>\n<line class=\"segment\" x1=\"34\" y1=\"90\" x2=\"90\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"69.04,54.96 64.8,66.27 57.73,59.2\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"34\" y1=\"90\" x2=\"90\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"69.04,125.04 57.73,120.8 64.8,113.73\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"90,101.6 85,90.6 95,90.6\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"34\" x2=\"146\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"126.8,34 115.8,39 115.8,29\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"146\" x2=\"146\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"123.48,79.03 123.04,91.11 114.09,86.64\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"146\" x2=\"146\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"126.8,146 115.8,151 115.8,141\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"146\" x2=\"202\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"156.97,112.52 149.36,121.91 144.89,112.96\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"146\" y1=\"34\" x2=\"202\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"181.04,69.04 169.73,64.8 176.8,57.73\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"146\" y1=\"146\" x2=\"202\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"181.04,110.96 176.8,122.27 169.73,115.2\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"34\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"25\" y=\"95\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"90\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"90\" y=\"23\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"90\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"90\" y=\"168\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-D\" cx=\"146\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"146\" y=\"23\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">D</text>\n<circle class=\"pt\" id=\"pt-E\" cx=\"146\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"146\" y=\"168\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">E</text>\n<circle class=\"pt\" id=\"pt-F\" cx=\"202\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"211\" y=\"95\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">F</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(9\\) routes",
        "correct": false,
        "feedback": "Chose \\(9\\) routes. Counted the \\(9\\) roads instead of the routes; a route is a whole path from A to F and one road is used by several routes, so there are \\(3 + 2 + 2 = 7\\) routes.",
        "misconceptionId": "G7-PATHS:d20-A"
      },
      {
        "text": "\\(4\\) routes",
        "correct": false,
        "feedback": "Chose \\(4\\) routes. Left out the road B-C; routes such as A-B-C-F and A-B-C-D-F use it, and counting them gives \\(3 + 2 + 2 = 7\\) routes.",
        "misconceptionId": "G7-PATHS:d20-B"
      },
      {
        "text": "\\(7\\) routes",
        "correct": true,
        "feedback": "Correct. Sort the routes by the last road. D-F ends \\(3\\) routes (A-B-D-F, A-B-C-D-F, A-C-D-F), E-F ends \\(2\\) (A-B-C-E-F, A-C-E-F) and C-F ends \\(2\\) (A-B-C-F, A-C-F), and no route is in two groups, so \\(3 + 2 + 2 = 7\\) routes."
      },
      {
        "text": "\\(5\\) routes",
        "correct": false,
        "feedback": "Chose \\(5\\) routes. Left out the road C-F and its two routes A-B-C-F and A-C-F; counting them as well gives \\(3 + 2 + 2 = 7\\) routes.",
        "misconceptionId": "G7-PATHS:d20-D"
      }
    ],
    "backward": "No Stage 8 objective covers counting; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PATHS:d20-A",
        "description": "Chose \\(9\\) routes",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Counted the \\(9\\) roads instead of the routes; a route is a whole path from A to F and one road is used by several routes, so there are \\(3 + 2 + 2 = 7\\) routes.",
        "remediation": "List paths systematically: count every path, subtract those through a blocked point, and add back any path removed twice. For shortest routes, total every route."
      },
      {
        "misconceptionId": "G7-PATHS:d20-B",
        "description": "Chose \\(4\\) routes",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Left out the road B-C; routes such as A-B-C-F and A-B-C-D-F use it, and counting them gives \\(3 + 2 + 2 = 7\\) routes.",
        "remediation": "List paths systematically: count every path, subtract those through a blocked point, and add back any path removed twice. For shortest routes, total every route."
      },
      {
        "misconceptionId": "G7-PATHS:d20-D",
        "description": "Chose \\(5\\) routes",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Left out the road C-F and its two routes A-B-C-F and A-C-F; counting them as well gives \\(3 + 2 + 2 = 7\\) routes.",
        "remediation": "List paths systematically: count every path, subtract those through a blocked point, and add back any path removed twice. For shortest routes, total every route."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "question": "Ravi counts plans that each have one bus, one day, one guide and one meal. Which line is the first mistake, whether or not the lines after it follow from it? Choices: bus \\(3\\), day \\(4\\), guide \\(5\\), meal \\(2\\) Step 1: \\(3 × 4 = 12\\) Step 2: \\(12 + 5 = 17\\) Step 3: \\(17 × 2 = 34\\)",
    "options": [
      {
        "text": "Step 1: \\(3 × 4 = 12\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(3 × 4 = 12\\). Each of the \\(3\\) buses goes with each of the \\(4\\) days, so \\(3 × 4 = 12\\) is right; the first mistake comes later.",
        "misconceptionId": "G7-STEP:d21-A"
      },
      {
        "text": "No step is wrong: \\(17 × 2 = 34\\)",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(17 × 2 = 34\\). A step is wrong: the \\(5\\) guides go with each of the \\(12\\) pairs, so Step 2 should be \\(12 × 5 = 60\\) and the right count is \\(60 × 2 = 120\\) plans.",
        "misconceptionId": "G7-STEP:d21-B"
      },
      {
        "text": "Step 3: \\(17 × 2 = 34\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(17 × 2 = 34\\). This line follows from the line before it, so it is not the first mistake; the first mistake is Step 2, which adds the guides where it should multiply.",
        "misconceptionId": "G7-STEP:d21-C"
      },
      {
        "text": "Step 2: \\(12 + 5 = 17\\)",
        "correct": true,
        "feedback": "Correct. The \\(5\\) guides go with each of the \\(12\\) bus-and-day pairs, so Step 2 should be \\(12 × 5 = 60\\), not \\(12 + 5 = 17\\); the right count is \\(60 × 2 = 120\\) plans."
      }
    ],
    "backward": "No Stage 8 objective covers finding the first wrong step in a count; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d21-A",
        "description": "Chose Step 1: \\(3 × 4 = 12\\)",
        "rootCause": "Error Location Misidentified — Each of the \\(3\\) buses goes with each of the \\(4\\) days, so \\(3 × 4 = 12\\) is right; the first mistake comes later.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d21-B",
        "description": "Chose No step is wrong: \\(17 × 2 = 34\\)",
        "rootCause": "Error Location Misidentified — A step is wrong: the \\(5\\) guides go with each of the \\(12\\) pairs, so Step 2 should be \\(12 × 5 = 60\\) and the right count is \\(60 × 2 = 120\\) plans.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d21-C",
        "description": "Chose Step 3: \\(17 × 2 = 34\\)",
        "rootCause": "Error Location Misidentified — This line follows from the line before it, so it is not the first mistake; the first mistake is Step 2, which adds the guides where it should multiply.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Deduction",
    "question": "A coach says: every player who scored at least \\(12\\) points also took at least \\(3\\) catches. Which player's record shows the coach is wrong? Table: Columns points, catches; Esha — \\(14\\), \\(4\\); Farid — \\(12\\), \\(2\\); Gita — \\(9\\), \\(2\\); Hari — \\(15\\), \\(3\\)",
    "options": [
      {
        "text": "Esha scored \\(14\\) points and took \\(4\\) catches",
        "correct": false,
        "feedback": "Chose Esha scored \\(14\\) points and took \\(4\\) catches. This record fits the coach's claim, and one record that agrees does not show a claim is wrong.",
        "misconceptionId": "G7-COUNTEREX:d22-A"
      },
      {
        "text": "Gita scored \\(9\\) points and took \\(2\\) catches",
        "correct": false,
        "feedback": "Chose Gita scored \\(9\\) points and took \\(2\\) catches. Gita took too few catches but scored fewer than \\(12\\) points, so the claim says nothing about her.",
        "misconceptionId": "G7-MUSTMAY:d22-B"
      },
      {
        "text": "Farid scored \\(12\\) points and took \\(2\\) catches",
        "correct": true,
        "feedback": "Correct. Farid scored \\(12\\) points, which is at least \\(12\\), but took \\(2\\) catches, which is fewer than \\(3\\), so he breaks the claim."
      },
      {
        "text": "Hari scored \\(15\\) points and took \\(3\\) catches",
        "correct": false,
        "feedback": "Chose Hari scored \\(15\\) points and took \\(3\\) catches. Read at least \\(3\\) as more than \\(3\\); \\(3\\) catches is at least \\(3\\), so the claim holds for Hari.",
        "misconceptionId": "G7-ATLEAST:d22-D"
      }
    ],
    "backward": "No Stage 8 objective covers disproving a claim with one case; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNTEREX:d22-A",
        "description": "Chose Esha scored \\(14\\) points and took \\(4\\) catches",
        "rootCause": "Claim Accepted Without Checking It — This record fits the coach's claim, and one record that agrees does not show a claim is wrong.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G7-MUSTMAY:d22-B",
        "description": "Chose Gita scored \\(9\\) points and took \\(2\\) catches",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — Gita took too few catches but scored fewer than \\(12\\) points, so the claim says nothing about her.",
        "remediation": "A statement must be true only if every case that fits the facts makes it true. If one allowed case breaks it, it only may be true."
      },
      {
        "misconceptionId": "G7-ATLEAST:d22-D",
        "description": "Chose Hari scored \\(15\\) points and took \\(3\\) catches",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Read at least \\(3\\) as more than \\(3\\); \\(3\\) catches is at least \\(3\\), so the claim holds for Hari.",
        "remediation": "At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "question": "Five children stand in a row. Asha and Binu must stand next to each other. How many arrangements are possible? List: Asha, Binu, Chitra, Dev, Esha",
    "options": [
      {
        "text": "\\(48\\) arrangements",
        "correct": true,
        "feedback": "Correct. Take Asha and Binu as one block: \\(4\\) things stand in a row in \\(4 × 3 × 2 × 1 = 24\\) arrangements, and the block can read Asha then Binu or Binu then Asha, so \\(24 × 2 = 48\\) arrangements."
      },
      {
        "text": "\\(24\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(24\\) arrangements. Took Asha and Binu as one block and arranged \\(4\\) things \\((4 × 3 × 2 × 1 = 24)\\) but allowed only one order inside the block; Asha then Binu and Binu then Asha both count, so \\(24 × 2 = 48\\) arrangements.",
        "misconceptionId": "G7-REPEATRULE:d23-B"
      },
      {
        "text": "\\(120\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(120\\) arrangements. Counted all \\(5\\) children in any order \\((5 × 4 × 3 × 2 × 1 = 120)\\) and ignored the rule; Asha and Binu form one block, so \\(4\\) things stand in a row (\\(24\\) arrangements) and the block has \\(2\\) orders: \\(24 × 2 = 48\\) arrangements.",
        "misconceptionId": "G7-CONDITION:d23-C"
      },
      {
        "text": "\\(36\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(36\\) arrangements. Gave the pair only \\(3\\) places in the row \\((5 − 2 = 3)\\), with \\(6\\) ways for the others and \\(2\\) orders \\((3 × 6 × 2 = 36)\\); two children side by side can start at \\(4\\) places, so \\(4 × 6 × 2 = 48\\) arrangements.",
        "misconceptionId": "G7-INCOMPLETE:d23-D"
      }
    ],
    "backward": "No Stage 8 objective covers counting; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REPEATRULE:d23-B",
        "description": "Chose \\(24\\) arrangements",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Took Asha and Binu as one block and arranged \\(4\\) things \\((4 × 3 × 2 × 1 = 24)\\) but allowed only one order inside the block; Asha then Binu and Binu then Asha both count, so \\(24 × 2 = 48\\) arrangements.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G7-CONDITION:d23-C",
        "description": "Chose \\(120\\) arrangements",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted all \\(5\\) children in any order \\((5 × 4 × 3 × 2 × 1 = 120)\\) and ignored the rule; Asha and Binu form one block, so \\(4\\) things stand in a row (\\(24\\) arrangements) and the block has \\(2\\) orders: \\(24 × 2 = 48\\) arrangements.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d23-D",
        "description": "Chose \\(36\\) arrangements",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave the pair only \\(3\\) places in the row \\((5 − 2 = 3)\\), with \\(6\\) ways for the others and \\(2\\) orders \\((3 × 6 × 2 = 36)\\); two children side by side can start at \\(4\\) places, so \\(4 × 6 × 2 = 48\\) arrangements.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "question": "Two fair dice are rolled and the numbers are multiplied. Which statement is correct?",
    "options": [
      {
        "text": "Products \\(4\\) and \\(9\\) each have \\(2\\) outcomes",
        "correct": false,
        "feedback": "Chose Products \\(4\\) and \\(9\\) each have \\(2\\) outcomes. Product \\(4\\) is (\\(1\\), \\(4\\)), (\\(4\\), \\(1\\)) and (\\(2\\), \\(2\\)), which is \\(3\\) outcomes, and product \\(9\\) is only (\\(3\\), \\(3\\)), which is \\(1\\) outcome; neither has \\(2\\).",
        "misconceptionId": "G7-OVERLAP:d24-A"
      },
      {
        "text": "Products \\(6\\) and \\(12\\) each have \\(4\\) outcomes",
        "correct": true,
        "feedback": "Correct. Product \\(6\\) is (\\(1\\), \\(6\\)), (\\(6\\), \\(1\\)), (\\(2\\), \\(3\\)) and (\\(3\\), \\(2\\)), and product \\(12\\) is (\\(2\\), \\(6\\)), (\\(6\\), \\(2\\)), (\\(3\\), \\(4\\)) and (\\(4\\), \\(3\\)), so each has \\(4\\) outcomes."
      },
      {
        "text": "Products \\(6\\) and \\(8\\) each have \\(4\\) outcomes",
        "correct": false,
        "feedback": "Chose Products \\(6\\) and \\(8\\) each have \\(4\\) outcomes. Product \\(6\\) does have \\(4\\) outcomes, but product \\(8\\) is only (\\(2\\), \\(4\\)) and (\\(4\\), \\(2\\)), which is \\(2\\) outcomes.",
        "misconceptionId": "G7-INCOMPLETE:d24-C"
      },
      {
        "text": "Products \\(2\\) and \\(3\\) each have \\(1\\) outcome",
        "correct": false,
        "feedback": "Chose Products \\(2\\) and \\(3\\) each have \\(1\\) outcome. Counted (\\(1\\), \\(2\\)) and (\\(1\\), \\(3\\)) and left out the other order; the dice can show (\\(2\\), \\(1\\)) and (\\(3\\), \\(1\\)) too, so each has \\(2\\) outcomes.",
        "misconceptionId": "G7-COUNT:d24-D"
      }
    ],
    "backward": "No Stage 8 objective covers choosing which counting statement is correct; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:d24-A",
        "description": "Chose Products \\(4\\) and \\(9\\) each have \\(2\\) outcomes",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Product \\(4\\) is (\\(1\\), \\(4\\)), (\\(4\\), \\(1\\)) and (\\(2\\), \\(2\\)), which is \\(3\\) outcomes, and product \\(9\\) is only (\\(3\\), \\(3\\)), which is \\(1\\) outcome; neither has \\(2\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d24-C",
        "description": "Chose Products \\(6\\) and \\(8\\) each have \\(4\\) outcomes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Product \\(6\\) does have \\(4\\) outcomes, but product \\(8\\) is only (\\(2\\), \\(4\\)) and (\\(4\\), \\(2\\)), which is \\(2\\) outcomes.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-COUNT:d24-D",
        "description": "Chose Products \\(2\\) and \\(3\\) each have \\(1\\) outcome",
        "rootCause": "Counting Off-By-One — Counted (\\(1\\), \\(2\\)) and (\\(1\\), \\(3\\)) and left out the other order; the dice can show (\\(2\\), \\(1\\)) and (\\(3\\), \\(1\\)) too, so each has \\(2\\) outcomes.",
        "remediation": "Count with a small case first and decide whether the end points are included."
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
    "question": "Ravi cycles from the bottom-left corner to the top-right corner of a town grid, moving only right or up. One street is closed for repairs. How many paths can he take? Grid: \\(3\\) by \\(2\\); blocked \\((2\\,0)\\)-\\((3\\,0)\\)<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"22 12 118 90\" width=\"189\" height=\"144\" role=\"img\" aria-label=\"A coordinate grid with x from 0 to 3 and y from 0 to 2; one square is one unit; the axes are not numbered; the streets are drawn; the closed street is drawn as a red dashed line with a cross.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from 0 to 3 and y from 0 to 2; one square is one unit; the axes are not numbered; the streets are drawn.</title>\n<line class=\"segment\" x1=\"34\" y1=\"90\" x2=\"62\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"34\" y1=\"90\" x2=\"34\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"90\" x2=\"90\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"90\" x2=\"62\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"90\" x2=\"90\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"118\" y1=\"90\" x2=\"118\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"34\" y1=\"62\" x2=\"62\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"34\" y1=\"62\" x2=\"34\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"62\" x2=\"90\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"62\" x2=\"62\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"62\" x2=\"118\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"62\" x2=\"90\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"118\" y1=\"62\" x2=\"118\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"34\" y1=\"34\" x2=\"62\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"34\" x2=\"90\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"34\" x2=\"118\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"closed\" x1=\"90\" y1=\"90\" x2=\"118\" y2=\"90\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-dasharray=\"5 4\"/>\n<path class=\"closed-x\" d=\"M99 85 L109 95 M109 85 L99 95\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"34\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-B\" cx=\"62\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-C\" cx=\"90\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-D\" cx=\"118\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-E\" cx=\"34\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-F\" cx=\"62\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-G\" cx=\"90\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-H\" cx=\"118\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-I\" cx=\"34\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-J\" cx=\"62\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-K\" cx=\"90\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-L\" cx=\"118\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(10\\) paths",
        "correct": false,
        "feedback": "Chose \\(10\\) paths. Counted the paths of the whole grid and ignored the closed street; \\(1\\) of those \\(10\\) paths uses it, so \\(10 − 1 = 9\\) paths remain.",
        "misconceptionId": "G7-CONDITION:r1-A"
      },
      {
        "text": "\\(9\\) paths",
        "correct": true,
        "feedback": "Correct. The whole grid has \\(10\\) paths. Only \\(1\\) path uses the closed street (along the bottom to the end, then up), so \\(10 − 1 = 9\\) paths."
      },
      {
        "text": "\\(11\\) paths",
        "correct": false,
        "feedback": "Chose \\(11\\) paths. Added the \\(1\\) path that uses the closed street instead of taking it away; it is lost, so \\(10 − 1 = 9\\) paths.",
        "misconceptionId": "G7-OPSWAP:r1-C"
      },
      {
        "text": "\\(7\\) paths",
        "correct": false,
        "feedback": "Chose \\(7\\) paths. Took away all \\(3\\) paths that pass through the corner at the start of the closed street; only the \\(1\\) path that uses the street itself is lost, so \\(10 − 1 = 9\\) paths.",
        "misconceptionId": "G7-PATHS:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the paths on a street grid with a closed street.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONDITION:r1-A",
        "description": "Chose \\(10\\) paths",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted the paths of the whole grid and ignored the closed street; \\(1\\) of those \\(10\\) paths uses it, so \\(10 − 1 = 9\\) paths remain.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G7-OPSWAP:r1-C",
        "description": "Chose \\(11\\) paths",
        "rootCause": "Wrong Operation Substituted — Added the \\(1\\) path that uses the closed street instead of taking it away; it is lost, so \\(10 − 1 = 9\\) paths.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-PATHS:r1-D",
        "description": "Chose \\(7\\) paths",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Took away all \\(3\\) paths that pass through the corner at the start of the closed street; only the \\(1\\) path that uses the street itself is lost, so \\(10 − 1 = 9\\) paths.",
        "remediation": "List paths systematically: count every path, subtract those through a blocked point, and add back any path removed twice. For shortest routes, total every route."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "question": "Rickshaws can drive only one way along each of these roads between \\(6\\) stops. How many different routes lead from S to Q? Net: S-K, S-L, K-L, L-M, L-N, M-N, M-Q, N-Q<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"13 1 220 179\" width=\"352\" height=\"286\" role=\"img\" aria-label=\"A coordinate grid with x from 0 to 6 and y from 0 to 4; one square is one unit; the axes are not numbered; point S is marked; point K is marked; point L is marked; point M is marked; point N is marked; point Q is marked; segment SK is drawn; segment SL is drawn; segment KL is drawn; segment LM is drawn; segment LN is drawn; segment MN is drawn; segment MQ is drawn; segment NQ is drawn; an arrow on each road shows the one direction it can be used.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from 0 to 6 and y from 0 to 4; one square is one unit; the axes are not numbered; point S is marked; point K is marked; point L is marked; point M is marked; point N is marked; point Q is marked; segment SK is drawn; segment SL is drawn; segment KL is drawn; segment LM is drawn; segment LN is drawn; segment MN is drawn; segment MQ is drawn; segment NQ is drawn.</title>\n<line class=\"segment\" x1=\"34\" y1=\"90\" x2=\"90\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"69.04,125.04 57.73,120.8 64.8,113.73\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"34\" y1=\"90\" x2=\"90\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"69.04,54.96 64.8,66.27 57.73,59.2\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"146\" x2=\"90\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"90,78.4 95,89.4 85,89.4\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"34\" x2=\"146\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"123.48,100.97 114.09,93.36 123.04,88.89\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"34\" x2=\"146\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"126.8,34 115.8,39 115.8,29\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"146\" y1=\"146\" x2=\"146\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"146,78.4 151,89.4 141,89.4\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"146\" y1=\"146\" x2=\"202\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"181.04,110.96 176.8,122.27 169.73,115.2\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"146\" y1=\"34\" x2=\"202\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"181.04,69.04 169.73,64.8 176.8,57.73\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-S\" cx=\"34\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"25\" y=\"95\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">S</text>\n<circle class=\"pt\" id=\"pt-K\" cx=\"90\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"90\" y=\"168\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">K</text>\n<circle class=\"pt\" id=\"pt-L\" cx=\"90\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"90\" y=\"23\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">L</text>\n<circle class=\"pt\" id=\"pt-M\" cx=\"146\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"146\" y=\"168\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">M</text>\n<circle class=\"pt\" id=\"pt-N\" cx=\"146\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"146\" y=\"23\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">N</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"202\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"211\" y=\"95\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(8\\) routes",
        "correct": false,
        "feedback": "Chose \\(8\\) routes. Counted the \\(8\\) roads on the map; a route is a whole path from S to Q, and the paths go through L in \\(2 × 3 = 6\\) ways.",
        "misconceptionId": "G7-PATHS:r2-A"
      },
      {
        "text": "\\(3\\) routes",
        "correct": false,
        "feedback": "Chose \\(3\\) routes. Counted only the ways on from L to Q and forgot that L can be reached in \\(2\\) ways, so each of the \\(3\\) ways is used twice: \\(2 × 3 = 6\\) routes.",
        "misconceptionId": "G7-PATHS:r2-B"
      },
      {
        "text": "\\(5\\) routes",
        "correct": false,
        "feedback": "Chose \\(5\\) routes. Added the \\(2\\) ways to reach L and the \\(3\\) ways on \\((2 + 3 = 5)\\); every way to reach L can be followed by every way on, so the ways multiply: \\(2 × 3 = 6\\) routes.",
        "misconceptionId": "G7-PRODRULE:r2-C"
      },
      {
        "text": "\\(6\\) routes",
        "correct": true,
        "feedback": "Correct. Every route passes through L. There are \\(2\\) ways to reach L (S-L and S-K-L) and \\(3\\) ways on from L to Q (L-M-Q, L-N-Q and L-M-N-Q), so \\(2 × 3 = 6\\) routes."
      }
    ],
    "backward": "Earlier in this chapter the routes of a one-way network were counted by casework on the last road.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PATHS:r2-A",
        "description": "Chose \\(8\\) routes",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Counted the \\(8\\) roads on the map; a route is a whole path from S to Q, and the paths go through L in \\(2 × 3 = 6\\) ways.",
        "remediation": "List paths systematically: count every path, subtract those through a blocked point, and add back any path removed twice. For shortest routes, total every route."
      },
      {
        "misconceptionId": "G7-PATHS:r2-B",
        "description": "Chose \\(3\\) routes",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Counted only the ways on from L to Q and forgot that L can be reached in \\(2\\) ways, so each of the \\(3\\) ways is used twice: \\(2 × 3 = 6\\) routes.",
        "remediation": "List paths systematically: count every path, subtract those through a blocked point, and add back any path removed twice. For shortest routes, total every route."
      },
      {
        "misconceptionId": "G7-PRODRULE:r2-C",
        "description": "Chose \\(5\\) routes",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(2\\) ways to reach L and the \\(3\\) ways on \\((2 + 3 = 5)\\); every way to reach L can be followed by every way on, so the ways multiply: \\(2 × 3 = 6\\) routes.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "question": "Meena counts \\(3\\)-digit codes that use the digits \\(0\\) to \\(3\\), may repeat digits and cannot begin with \\(0\\). Which line is the first mistake, whether or not the lines after it follow from it? Step 1: \\(4 − 1 = 3\\) Step 2: \\(3 × 3 = 9\\) Step 3: \\(9 × 3 = 27\\)",
    "options": [
      {
        "text": "Step 1: \\(4 − 1 = 3\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(4 − 1 = 3\\). The first digit cannot be \\(0\\), so it has \\(4 − 1 = 3\\) choices and this line is right; the first mistake comes later.",
        "misconceptionId": "G7-STEP:r3-A"
      },
      {
        "text": "Step 3: \\(9 × 3 = 27\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(9 × 3 = 27\\). This line follows from the line before it, so it is not the first mistake; the first mistake is Step 2, which takes \\(0\\) away from the second digit too.",
        "misconceptionId": "G7-STEP:r3-B"
      },
      {
        "text": "Step 2: \\(3 × 3 = 9\\)",
        "correct": true,
        "feedback": "Correct. Only the first digit cannot be \\(0\\), so the second digit keeps all \\(4\\) choices and Step 2 should be \\(3 × 4 = 12\\), not \\(3 × 3 = 9\\); the right count is \\(12 × 4 = 48\\) codes."
      },
      {
        "text": "No step is wrong: \\(9 × 3 = 27\\)",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(9 × 3 = 27\\). A step is wrong: the second and third digits may be \\(0\\), so they have \\(4\\) choices each and the right count is \\(3 × 4 × 4 = 48\\) codes.",
        "misconceptionId": "G7-MULTIPLES:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in a count.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r3-A",
        "description": "Chose Step 1: \\(4 − 1 = 3\\)",
        "rootCause": "Error Location Misidentified — The first digit cannot be \\(0\\), so it has \\(4 − 1 = 3\\) choices and this line is right; the first mistake comes later.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r3-B",
        "description": "Chose Step 3: \\(9 × 3 = 27\\)",
        "rootCause": "Error Location Misidentified — This line follows from the line before it, so it is not the first mistake; the first mistake is Step 2, which takes \\(0\\) away from the second digit too.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-MULTIPLES:r3-D",
        "description": "Chose No step is wrong: \\(9 × 3 = 27\\)",
        "rootCause": "Multiple Missed When Counting in a Table — A step is wrong: the second and third digits may be \\(0\\), so they have \\(4\\) choices each and the right count is \\(3 × 4 × 4 = 48\\) codes.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Deduction",
    "question": "A coach says: every team that lost at most \\(3\\) matches reached the final. In the table Y means yes and N means no. Which team's record shows the coach is wrong? Table: Columns lost, final; Lions — \\(3\\), N; Tigers — \\(4\\), N; Bulls — \\(1\\), Y; Hawks — \\(5\\), Y",
    "options": [
      {
        "text": "Lions lost \\(3\\) matches and missed the final",
        "correct": true,
        "feedback": "Correct. The Lions lost \\(3\\) matches, which is at most \\(3\\), but missed the final, so they break the claim."
      },
      {
        "text": "Tigers lost \\(4\\) matches and missed the final",
        "correct": false,
        "feedback": "Chose Tigers lost \\(4\\) matches and missed the final. Read at most \\(3\\) as at most \\(4\\); \\(4\\) matches lost is more than \\(3\\), so the claim says nothing about the Tigers.",
        "misconceptionId": "G7-MUSTMAY:r4-B"
      },
      {
        "text": "Hawks lost \\(5\\) matches and reached the final",
        "correct": false,
        "feedback": "Chose Hawks lost \\(5\\) matches and reached the final. A team that lost \\(5\\) matches is not covered by the claim, and reaching the final cannot break it.",
        "misconceptionId": "G7-COUNTEREX:r4-C"
      },
      {
        "text": "Bulls lost \\(1\\) match and reached the final",
        "correct": false,
        "feedback": "Chose Bulls lost \\(1\\) match and reached the final. This record fits the claim, and one record that agrees does not show a claim is wrong.",
        "misconceptionId": "G7-COUNTEREX:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the one record that breaks a claim.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MUSTMAY:r4-B",
        "description": "Chose Tigers lost \\(4\\) matches and missed the final",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — Read at most \\(3\\) as at most \\(4\\); \\(4\\) matches lost is more than \\(3\\), so the claim says nothing about the Tigers.",
        "remediation": "A statement must be true only if every case that fits the facts makes it true. If one allowed case breaks it, it only may be true."
      },
      {
        "misconceptionId": "G7-COUNTEREX:r4-C",
        "description": "Chose Hawks lost \\(5\\) matches and reached the final",
        "rootCause": "Claim Accepted Without Checking It — A team that lost \\(5\\) matches is not covered by the claim, and reaching the final cannot break it.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G7-COUNTEREX:r4-D",
        "description": "Chose Bulls lost \\(1\\) match and reached the final",
        "rootCause": "Claim Accepted Without Checking It — This record fits the claim, and one record that agrees does not show a claim is wrong.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "question": "Four friends sit in a row on a bench. Meena and Dev must sit next to each other. How many seatings are possible? List: Meena, Dev, Esha, Farid",
    "options": [
      {
        "text": "\\(6\\) seatings",
        "correct": false,
        "feedback": "Chose \\(6\\) seatings. Took Meena and Dev as one block and arranged \\(3\\) things \\((3 × 2 × 1 = 6)\\) but allowed one order inside the block; Meena then Dev and Dev then Meena both count, so \\(6 × 2 = 12\\) seatings.",
        "misconceptionId": "G7-REPEATRULE:r5-A"
      },
      {
        "text": "\\(12\\) seatings",
        "correct": true,
        "feedback": "Correct. Take Meena and Dev as one block: \\(3\\) things sit in a row in \\(3 × 2 × 1 = 6\\) seatings, and the block can read either way round, so \\(6 × 2 = 12\\) seatings."
      },
      {
        "text": "\\(8\\) seatings",
        "correct": false,
        "feedback": "Chose \\(8\\) seatings. Added the \\(6\\) seatings of the \\(3\\) things and the \\(2\\) orders in the block \\((6 + 2 = 8)\\); the choices are made one after the other, so they multiply: \\(6 × 2 = 12\\) seatings.",
        "misconceptionId": "G7-PRODRULE:r5-C"
      },
      {
        "text": "\\(18\\) seatings",
        "correct": false,
        "feedback": "Chose \\(18\\) seatings. Took the \\(6\\) seatings with the pair in one order away from the \\(24\\) seatings of \\(4\\) friends \\((24 − 6 = 18)\\); the pair can sit in \\(2\\) orders, so the seatings with them together are \\(6 × 2 = 12\\).",
        "misconceptionId": "G7-ORDERMATTERS:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for two named people who must stand together.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REPEATRULE:r5-A",
        "description": "Chose \\(6\\) seatings",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Took Meena and Dev as one block and arranged \\(3\\) things \\((3 × 2 × 1 = 6)\\) but allowed one order inside the block; Meena then Dev and Dev then Meena both count, so \\(6 × 2 = 12\\) seatings.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G7-PRODRULE:r5-C",
        "description": "Chose \\(8\\) seatings",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(6\\) seatings of the \\(3\\) things and the \\(2\\) orders in the block \\((6 + 2 = 8)\\); the choices are made one after the other, so they multiply: \\(6 × 2 = 12\\) seatings.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G7-ORDERMATTERS:r5-D",
        "description": "Chose \\(18\\) seatings",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Took the \\(6\\) seatings with the pair in one order away from the \\(24\\) seatings of \\(4\\) friends \\((24 − 6 = 18)\\); the pair can sit in \\(2\\) orders, so the seatings with them together are \\(6 × 2 = 12\\).",
        "remediation": "Read whether order matters. If AB and BA are the same, count each pair once (divide ordered counts by 2). If order matters, count both."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "question": "Two spinners, each with \\(4\\) equal sections numbered \\(1\\) to \\(4\\), are spun and the numbers are added. Which statement is correct?",
    "options": [
      {
        "text": "Sums \\(3\\) and \\(7\\) each have \\(2\\) outcomes",
        "correct": true,
        "feedback": "Correct. Sum \\(3\\) is (\\(1\\), \\(2\\)) and (\\(2\\), \\(1\\)), and sum \\(7\\) is (\\(3\\), \\(4\\)) and (\\(4\\), \\(3\\)), so each has \\(2\\) outcomes."
      },
      {
        "text": "Sums \\(2\\) and \\(8\\) each have \\(2\\) outcomes",
        "correct": false,
        "feedback": "Chose Sums \\(2\\) and \\(8\\) each have \\(2\\) outcomes. Counted (\\(1\\), \\(1\\)) and (\\(4\\), \\(4\\)) twice each; each is a single outcome, so sums \\(2\\) and \\(8\\) each have \\(1\\) outcome.",
        "misconceptionId": "G7-COUNT:r6-B"
      },
      {
        "text": "Sums \\(5\\) and \\(8\\) each have \\(3\\) outcomes",
        "correct": false,
        "feedback": "Chose Sums \\(5\\) and \\(8\\) each have \\(3\\) outcomes. Sum \\(5\\) is (\\(1\\), \\(4\\)), (\\(4\\), \\(1\\)), (\\(2\\), \\(3\\)) and (\\(3\\), \\(2\\)), which is \\(4\\) outcomes, and sum \\(8\\) is only (\\(4\\), \\(4\\)), which is \\(1\\) outcome.",
        "misconceptionId": "G7-INCOMPLETE:r6-C"
      },
      {
        "text": "Sums \\(4\\) and \\(7\\) each have \\(3\\) outcomes",
        "correct": false,
        "feedback": "Chose Sums \\(4\\) and \\(7\\) each have \\(3\\) outcomes. Sum \\(4\\) does have \\(3\\) outcomes, (\\(1\\), \\(3\\)), (\\(3\\), \\(1\\)) and (\\(2\\), \\(2\\)), but sum \\(7\\) is only (\\(3\\), \\(4\\)) and (\\(4\\), \\(3\\)), which is \\(2\\) outcomes.",
        "misconceptionId": "G7-INCOMPLETE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the number of outcomes that make a stated total.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:r6-B",
        "description": "Chose Sums \\(2\\) and \\(8\\) each have \\(2\\) outcomes",
        "rootCause": "Counting Off-By-One — Counted (\\(1\\), \\(1\\)) and (\\(4\\), \\(4\\)) twice each; each is a single outcome, so sums \\(2\\) and \\(8\\) each have \\(1\\) outcome.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r6-C",
        "description": "Chose Sums \\(5\\) and \\(8\\) each have \\(3\\) outcomes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Sum \\(5\\) is (\\(1\\), \\(4\\)), (\\(4\\), \\(1\\)), (\\(2\\), \\(3\\)) and (\\(3\\), \\(2\\)), which is \\(4\\) outcomes, and sum \\(8\\) is only (\\(4\\), \\(4\\)), which is \\(1\\) outcome.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r6-D",
        "description": "Chose Sums \\(4\\) and \\(7\\) each have \\(3\\) outcomes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Sum \\(4\\) does have \\(3\\) outcomes, (\\(1\\), \\(3\\)), (\\(3\\), \\(1\\)) and (\\(2\\), \\(2\\)), but sum \\(7\\) is only (\\(3\\), \\(4\\)) and (\\(4\\), \\(3\\)), which is \\(2\\) outcomes.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Systematic listing and fence-post",
    "question": "Dev counts the stalls along a \\(30\\) m lane with a stall at each end and one every \\(5\\) m. Which line is the first mistake: the first line that is wrong, whether or not later lines follow from it? Step 1: \\(30 ÷ 5 = 6\\) gaps Step 2: \\(6 + 1 = 7\\) stalls Step 3: There are \\(7\\) stalls",
    "options": [
      {
        "text": "Step 2: \\(6 + 1 = 7\\) stalls",
        "correct": false,
        "feedback": "Chose Step 2: \\(6 + 1 = 7\\) stalls. Thought a stall at each end means adding \\(2\\), so \\(6 + 2 = 8\\); the two ends are the first and last of the \\(7\\) stalls, and only \\(1\\) more than the gaps, so the line is right.",
        "misconceptionId": "G7-INCOMPLETE:r7-A"
      },
      {
        "text": "Step 1: \\(30 ÷ 5 = 6\\) gaps",
        "correct": false,
        "feedback": "Chose Step 1: \\(30 ÷ 5 = 6\\) gaps. Thought this line should already count the stalls, \\(7\\); it counts the pieces of the lane, and \\(30 ÷ 5 = 6\\) gaps is right.",
        "misconceptionId": "G7-COUNT:r7-B"
      },
      {
        "text": "Step 3: There are \\(7\\) stalls",
        "correct": false,
        "feedback": "Chose Step 3: There are \\(7\\) stalls. Thought the answer should be doubled to cover both sides of the lane; the stalls stand in one row, so \\(7\\) stalls is right.",
        "misconceptionId": "G7-OVERLAP:r7-C"
      },
      {
        "text": "No step is wrong: There are \\(7\\) stalls",
        "correct": true,
        "feedback": "Correct. The lane cuts into \\(30 ÷ 5 = 6\\) gaps, stalls at both ends make \\(6 + 1 = 7\\) stalls, and the last line says so; every line is right."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking a counting working line by line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r7-A",
        "description": "Chose Step 2: \\(6 + 1 = 7\\) stalls",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Thought a stall at each end means adding \\(2\\), so \\(6 + 2 = 8\\); the two ends are the first and last of the \\(7\\) stalls, and only \\(1\\) more than the gaps, so the line is right.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-COUNT:r7-B",
        "description": "Chose Step 1: \\(30 ÷ 5 = 6\\) gaps",
        "rootCause": "Counting Off-By-One — Thought this line should already count the stalls, \\(7\\); it counts the pieces of the lane, and \\(30 ÷ 5 = 6\\) gaps is right.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-OVERLAP:r7-C",
        "description": "Chose Step 3: There are \\(7\\) stalls",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Thought the answer should be doubled to cover both sides of the lane; the stalls stand in one row, so \\(7\\) stalls is right.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "question": "In a school of \\(60\\) pupils, \\(41\\) read Telugu books, \\(36\\) read English books and \\(4\\) read neither. How many read both?",
    "options": [
      {
        "text": "\\(56\\) pupils",
        "correct": false,
        "feedback": "Chose \\(56\\) pupils. Gave the pupils who read at least one language \\((60 − 4 = 56)\\); that group also holds those who read just one, and adding the two groups counts the readers of both twice, so \\(41 + 36 − 56 = 21\\) pupils.",
        "misconceptionId": "G7-OVERLAP:r8-A"
      },
      {
        "text": "\\(13\\) pupils",
        "correct": false,
        "feedback": "Chose \\(13\\) pupils. Took the \\(4\\) away from \\(41 + 36 − 60 = 17\\); but with \\(4\\) pupils outside both groups only \\(56\\) pupils read something, so \\(41 + 36 − 56 = 21\\) pupils.",
        "misconceptionId": "G7-OVERLAP:r8-B"
      },
      {
        "text": "\\(21\\) pupils",
        "correct": true,
        "feedback": "Correct. \\(60 − 4 = 56\\) pupils read at least one language; adding the groups counts readers of both twice, so \\(41 + 36 − 56 = 21\\) pupils read both."
      },
      {
        "text": "\\(36\\) pupils",
        "correct": false,
        "feedback": "Chose \\(36\\) pupils. Gave the smaller group as the overlap; that is the most who could read both, and the \\(4\\) who read neither fix it at \\(41 + 36 − 56 = 21\\) pupils.",
        "misconceptionId": "G7-BOUNDS:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the overlap was found from the group sizes and the pupils in neither.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:r8-A",
        "description": "Chose \\(56\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Gave the pupils who read at least one language \\((60 − 4 = 56)\\); that group also holds those who read just one, and adding the two groups counts the readers of both twice, so \\(41 + 36 − 56 = 21\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-OVERLAP:r8-B",
        "description": "Chose \\(13\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the \\(4\\) away from \\(41 + 36 − 60 = 17\\); but with \\(4\\) pupils outside both groups only \\(56\\) pupils read something, so \\(41 + 36 − 56 = 21\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-BOUNDS:r8-D",
        "description": "Chose \\(36\\) pupils",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Gave the smaller group as the overlap; that is the most who could read both, and the \\(4\\) who read neither fix it at \\(41 + 36 − 56 = 21\\) pupils.",
        "remediation": "Least overlap: the two totals added minus the whole group (or 0). Greatest overlap: the smaller group, unless another condition caps it."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "question": "A school fair stall lets a pupil choose one game, then one prize that goes with that game, then one of \\(4\\) ribbons. How many ways can this be done? Table: Columns prizes; ring toss — \\(6\\); darts — \\(2\\); ball throw — \\(3\\)",
    "options": [
      {
        "text": "\\(15\\) ways",
        "correct": false,
        "feedback": "Chose \\(15\\) ways. Added the \\(4\\) ribbons to the \\(11\\) pairs \\((11 + 4 = 15)\\); each pair goes with each ribbon, so there are \\(11 × 4 = 44\\) ways.",
        "misconceptionId": "G7-PRODRULE:r9-A"
      },
      {
        "text": "\\(11\\) ways",
        "correct": false,
        "feedback": "Chose \\(11\\) ways. Counted the game-and-prize pairs \\((6 + 2 + 3 = 11)\\) but left out the ribbon; each pair goes with each of the \\(4\\) ribbons, so there are \\(11 × 4 = 44\\) ways.",
        "misconceptionId": "G7-COUNT:r9-B"
      },
      {
        "text": "\\(36\\) ways",
        "correct": false,
        "feedback": "Chose \\(36\\) ways. Left out the darts \\(((6 + 3) × 4)\\); the darts are a game with \\(2\\) prizes too, so the pairs are \\(6 + 2 + 3 = 11\\) and there are \\(11 × 4 = 44\\) ways.",
        "misconceptionId": "G7-INCOMPLETE:r9-C"
      },
      {
        "text": "\\(44\\) ways",
        "correct": true,
        "feedback": "Correct. Ring toss has \\(6\\) prizes, darts \\(2\\) and ball throw \\(3\\), so there are \\(6 + 2 + 3 = 11\\) game-and-prize pairs; each pair goes with each of the \\(4\\) ribbons, so there are \\(11 × 4 = 44\\) ways."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting a stage that depends on the first by cases.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PRODRULE:r9-A",
        "description": "Chose \\(15\\) ways",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(4\\) ribbons to the \\(11\\) pairs \\((11 + 4 = 15)\\); each pair goes with each ribbon, so there are \\(11 × 4 = 44\\) ways.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G7-COUNT:r9-B",
        "description": "Chose \\(11\\) ways",
        "rootCause": "Counting Off-By-One — Counted the game-and-prize pairs \\((6 + 2 + 3 = 11)\\) but left out the ribbon; each pair goes with each of the \\(4\\) ribbons, so there are \\(11 × 4 = 44\\) ways.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r9-C",
        "description": "Chose \\(36\\) ways",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the darts \\(((6 + 3) × 4)\\); the darts are a game with \\(2\\) prizes too, so the pairs are \\(6 + 2 + 3 = 11\\) and there are \\(11 × 4 = 44\\) ways.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Deduction",
    "question": "Priya, Ravi and Sunita wear shirt numbers \\(4\\), \\(7\\) and \\(10\\), one each. Use the clues. Which statement is true? Clues: \\(1\\)) Ravi's number is greater than Priya's; \\(2\\)) Sunita's number is even; \\(3\\)) Priya's number is not \\(4\\)",
    "options": [
      {
        "text": "Priya wears shirt \\(10\\)",
        "correct": false,
        "feedback": "Chose Priya wears shirt \\(10\\). Left out clue \\(1\\); Ravi's number is greater than Priya's and no number is greater than \\(10\\), so Priya cannot wear \\(10\\).",
        "misconceptionId": "G7-CLUEREV:r10-A"
      },
      {
        "text": "Sunita wears shirt \\(7\\)",
        "correct": false,
        "feedback": "Chose Sunita wears shirt \\(7\\). Clue \\(2\\) says Sunita's number is even, and \\(7\\) is odd.",
        "misconceptionId": "G7-CLUEREV:r10-B"
      },
      {
        "text": "Ravi wears shirt \\(10\\)",
        "correct": true,
        "feedback": "Correct. Sunita's number is even, so it is \\(4\\) or \\(10\\); Priya's is not \\(4\\) and is below Ravi's, so Priya wears \\(7\\), Ravi wears \\(10\\) and Sunita wears \\(4\\)."
      },
      {
        "text": "Ravi wears shirt \\(7\\)",
        "correct": false,
        "feedback": "Chose Ravi wears shirt \\(7\\). Then Priya would wear the smaller number \\(4\\) by clue \\(1\\), which clue \\(3\\) does not allow.",
        "misconceptionId": "G7-CLUEREV:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for placing three people by clues.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CLUEREV:r10-A",
        "description": "Chose Priya wears shirt \\(10\\)",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Left out clue \\(1\\); Ravi's number is greater than Priya's and no number is greater than \\(10\\), so Priya cannot wear \\(10\\).",
        "remediation": "Use every clue, and read each comparison the right way round: \"A before B\" puts A first. Check the final answer against each clue."
      },
      {
        "misconceptionId": "G7-CLUEREV:r10-B",
        "description": "Chose Sunita wears shirt \\(7\\)",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Clue \\(2\\) says Sunita's number is even, and \\(7\\) is odd.",
        "remediation": "Use every clue, and read each comparison the right way round: \"A before B\" puts A first. Check the final answer against each clue."
      },
      {
        "misconceptionId": "G7-CLUEREV:r10-D",
        "description": "Chose Ravi wears shirt \\(7\\)",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Then Priya would wear the smaller number \\(4\\) by clue \\(1\\), which clue \\(3\\) does not allow.",
        "remediation": "Use every clue, and read each comparison the right way round: \"A before B\" puts A first. Check the final answer against each clue."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "question": "A chess team of \\(2\\) is picked from \\(8\\) pupils. Gopal is ill and cannot play. The order does not matter. How many teams are possible? List: Asha, Binu, Chitra, Dev, Esha, Farid, Gopal, Hema",
    "options": [
      {
        "text": "\\(28\\) teams",
        "correct": false,
        "feedback": "Chose \\(28\\) teams. Chose \\(2\\) from all \\(8\\) pupils \\((7 + 6 + 5 + 4 + 3 + 2 + 1 = 28)\\), which allows teams with Gopal; the team comes from the other \\(7\\) pupils, so \\(6 + 5 + 4 + 3 + 2 + 1 = 21\\) teams.",
        "misconceptionId": "G7-COMPLEMENT:r11-A"
      },
      {
        "text": "\\(21\\) teams",
        "correct": true,
        "feedback": "Correct. Gopal is out, so choose \\(2\\) from the other \\(7\\) pupils: Asha pairs with \\(6\\) others, Binu with the \\(5\\) after her, and so on, so \\(6 + 5 + 4 + 3 + 2 + 1 = 21\\) teams."
      },
      {
        "text": "\\(27\\) teams",
        "correct": false,
        "feedback": "Chose \\(27\\) teams. Took away only \\(1\\) team from the \\(28\\) teams of all \\(8\\) pupils; Gopal is in \\(7\\) of those teams (once with each other pupil), so \\(28 − 7 = 21\\) teams.",
        "misconceptionId": "G7-INCOMPLETE:r11-C"
      },
      {
        "text": "\\(49\\) teams",
        "correct": false,
        "feedback": "Chose \\(49\\) teams. Paired each of the \\(7\\) other pupils with each of the \\(7\\) other pupils \\((7 × 7 = 49)\\), which pairs a pupil with themselves and counts each team twice; the teams are listed as \\(6 + 5 + 4 + 3 + 2 + 1 = 21\\).",
        "misconceptionId": "G7-PAIRS:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing a team that leaves one pupil out.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPLEMENT:r11-A",
        "description": "Chose \\(28\\) teams",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Chose \\(2\\) from all \\(8\\) pupils \\((7 + 6 + 5 + 4 + 3 + 2 + 1 = 28)\\), which allows teams with Gopal; the team comes from the other \\(7\\) pupils, so \\(6 + 5 + 4 + 3 + 2 + 1 = 21\\) teams.",
        "remediation": "\"At least one\" = all − none. Count the ones to leave out, then take them from the total; do not give the left-out count as the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r11-C",
        "description": "Chose \\(27\\) teams",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only \\(1\\) team from the \\(28\\) teams of all \\(8\\) pupils; Gopal is in \\(7\\) of those teams (once with each other pupil), so \\(28 − 7 = 21\\) teams.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-PAIRS:r11-D",
        "description": "Chose \\(49\\) teams",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Paired each of the \\(7\\) other pupils with each of the \\(7\\) other pupils \\((7 × 7 = 49)\\), which pairs a pupil with themselves and counts each team twice; the teams are listed as \\(6 + 5 + 4 + 3 + 2 + 1 = 21\\).",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "question": "Anita spins a spinner numbered \\(1\\) to \\(5\\) and another numbered \\(1\\) to \\(4\\), each with equal sections. What is the probability that the two numbers multiply to an even number?",
    "options": [
      {
        "text": "\\(\\frac{7}{10}\\)",
        "correct": true,
        "feedback": "Correct. The spinners give \\(5 × 4 = 20\\) outcomes. The product is odd only when both numbers are odd, \\(3 × 2 = 6\\) outcomes, so \\(20 − 6 = 14\\) outcomes are even and the probability is \\(\\frac{14}{20} = \\frac{7}{10}\\)."
      },
      {
        "text": "\\(\\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{5}\\). Counted only the outcomes with both numbers even (\\(4\\) of \\(20\\)); one even number is enough to make the product even, so \\(14\\) of \\(20\\) are even.",
        "misconceptionId": "G7-OVERLAP:r12-B"
      },
      {
        "text": "\\(\\frac{3}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{10}\\). Found the probability that the product is odd (\\(6\\) of \\(20\\)); the question asks for even, which is the other \\(14\\) outcomes, so \\(\\frac{14}{20} = \\frac{7}{10}\\).",
        "misconceptionId": "G7-WRONGQ:r12-C"
      },
      {
        "text": "\\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\). Counted the outcomes with exactly one even number (\\(10\\) of \\(20\\)) and left out those with both even; the \\(4\\) outcomes with both even also give an even product, so \\(14\\) of \\(20\\).",
        "misconceptionId": "G7-COMPLEMENT:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the probability that a product is even.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:r12-B",
        "description": "Chose \\(\\frac{1}{5}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Counted only the outcomes with both numbers even (\\(4\\) of \\(20\\)); one even number is enough to make the product even, so \\(14\\) of \\(20\\) are even.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-WRONGQ:r12-C",
        "description": "Chose \\(\\frac{3}{10}\\)",
        "rootCause": "Wrong Value Reported — Found the probability that the product is odd (\\(6\\) of \\(20\\)); the question asks for even, which is the other \\(14\\) outcomes, so \\(\\frac{14}{20} = \\frac{7}{10}\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:r12-D",
        "description": "Chose \\(\\frac{1}{2}\\)",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Counted the outcomes with exactly one even number (\\(10\\) of \\(20\\)) and left out those with both even; the \\(4\\) outcomes with both even also give an even product, so \\(14\\) of \\(20\\).",
        "remediation": "\"At least one\" = all − none. Count the ones to leave out, then take them from the total; do not give the left-out count as the answer."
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
  title: "Counting and Logic — Advanced Core",
  subtitle: "Grade 7 · Level 2 · Advanced Core",
  description: "Systematic listing and fence-posts, the rule of product with constraints, ordered and unordered selections, casework, complement and overlap, and deduction — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with more cases and questions that take two steps. It is untimed. Write your working on paper before you choose. In this chapter a way is one different result that is counted once, and a question may ask how many ways, routes, lists or arrangements there are. An organised list writes the cases down in a fixed pattern so that none is missed or repeated. Each question says whether the choices are in order or not in order: in order means that the same objects in a different order are different cases, and not in order means that only which objects are chosen matters. A route follows the roads shown from one place to another, and every road is one-way and is used only in the direction shown. A statement is always true when it holds in every case, and a counterexample is one case that shows a statement is not always true. Information is shown in lines. A List line names the objects, such as List: red, blue, green. A Listed line shows cases already written down, separated by commas. A Choices line gives the stages of a task and the number of choices at each stage, such as Choices: shirt 3, cap 2. A Table line shows rows, each its name, a dash and its cells, separated by semicolons, and a blank ☐ stands for one missing value. A Venn line gives the four regions of two overlapping groups: only the first, both, only the second, and neither. A Net line gives one-way roads between places, each such as A-B 3, a road from A to B that is 3 long; when the question asks only about routes, a road may be written without its length, such as A-B. A Grid line gives a street grid, such as Grid: 3 by 2, with 3 blocks across and 2 blocks up; a corner is written (x, y), counting x blocks across and y blocks up from the bottom-left corner (0, 0), and a blocked street is named by its two corners. A Clues line gives numbered clues, and Step lines show a working one line at a time. Where a question shows a map or a cube, a value that the question asks for is not printed on it. Where a rule is needed, the question gives it. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
