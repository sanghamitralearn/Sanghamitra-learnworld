// Counting and Logic — Grade 7, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch13-counting-logic-level-1.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch13CountingLogicL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-13-counting-logic";
const CHAPTER_NAME = "Counting and Logic";
const LEVEL = 1;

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
    "question": "Ravi lists the even numbers from \\(6\\) to \\(30\\). How many numbers does he list?",
    "options": [
      {
        "text": "\\(12\\) numbers",
        "correct": false,
        "feedback": "Chose \\(12\\) numbers. Counted the \\(12\\) steps from \\(6\\) to \\(30\\), which are the gaps between neighbours; the first number \\(6\\) is one more, so \\(12 + 1 = 13\\) numbers.",
        "misconceptionId": "G7-COUNT:w1-A"
      },
      {
        "text": "\\(25\\) numbers",
        "correct": false,
        "feedback": "Chose \\(25\\) numbers. Counted every whole number from \\(6\\) to \\(30\\); Ravi lists only the even ones, so there are \\(13\\) numbers.",
        "misconceptionId": "G7-COUNT:w1-B"
      },
      {
        "text": "\\(13\\) numbers",
        "correct": true,
        "feedback": "Correct. The even numbers \\(6\\), \\(8\\), \\(10\\) and so on go up by \\(2\\), so there are \\((30 − 6) ÷ 2 = 12\\) steps from \\(6\\) to \\(30\\), and with the number \\(6\\) itself there are \\(12 + 1 = 13\\) numbers."
      },
      {
        "text": "\\(24\\) numbers",
        "correct": false,
        "feedback": "Chose \\(24\\) numbers. Took \\(30 − 6 = 24\\), which is the distance from \\(6\\) to \\(30\\); the listed numbers go up by \\(2\\), so there are \\(13\\) numbers.",
        "misconceptionId": "G7-OTHER:w1-D"
      }
    ],
    "retryHint": "Write the first few even numbers from \\(6\\) and keep going until you reach \\(30\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:w1-A",
        "description": "Chose \\(12\\) numbers",
        "rootCause": "Counting Off-By-One — Counted the \\(12\\) steps from \\(6\\) to \\(30\\), which are the gaps between neighbours; the first number \\(6\\) is one more, so \\(12 + 1 = 13\\) numbers.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-COUNT:w1-B",
        "description": "Chose \\(25\\) numbers",
        "rootCause": "Counting Off-By-One — Counted every whole number from \\(6\\) to \\(30\\); Ravi lists only the even ones, so there are \\(13\\) numbers.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-OTHER:w1-D",
        "description": "Chose \\(24\\) numbers",
        "rootCause": "Not Yet Grouped (Grade 7) — Took \\(30 − 6 = 24\\), which is the distance from \\(6\\) to \\(30\\); the listed numbers go up by \\(2\\), so there are \\(13\\) numbers.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "question": "At a school fair, pupils chose stalls. How many pupils chose the chaat stall? Venn: only chaat \\(6\\), both \\(4\\), only games \\(7\\), neither \\(3\\)",
    "options": [
      {
        "text": "\\(6\\) pupils",
        "correct": false,
        "feedback": "Chose \\(6\\) pupils. Counted only the pupils who chose chaat alone; the \\(4\\) who chose both stalls chose chaat too, so \\(6 + 4 = 10\\) pupils.",
        "misconceptionId": "G7-OVERLAP:w2-A"
      },
      {
        "text": "\\(10\\) pupils",
        "correct": true,
        "feedback": "Correct. The pupils who chose chaat are those in only chaat and those in both, so there are \\(6 + 4 = 10\\) pupils."
      },
      {
        "text": "\\(17\\) pupils",
        "correct": false,
        "feedback": "Chose \\(17\\) pupils. Added only chaat, both and only games \\((6 + 4 + 7 = 17)\\); the \\(7\\) who chose only games did not choose chaat, so \\(6 + 4 = 10\\) pupils.",
        "misconceptionId": "G7-OVERLAP:w2-C"
      },
      {
        "text": "\\(4\\) pupils",
        "correct": false,
        "feedback": "Chose \\(4\\) pupils. Counted only the pupils who chose both stalls; the \\(6\\) who chose chaat alone chose chaat too, so \\(6 + 4 = 10\\) pupils.",
        "misconceptionId": "G7-OVERLAP:w2-D"
      }
    ],
    "retryHint": "Chaat pupils are the ones in only chaat together with the ones in both.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:w2-A",
        "description": "Chose \\(6\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Counted only the pupils who chose chaat alone; the \\(4\\) who chose both stalls chose chaat too, so \\(6 + 4 = 10\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-OVERLAP:w2-C",
        "description": "Chose \\(17\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added only chaat, both and only games \\((6 + 4 + 7 = 17)\\); the \\(7\\) who chose only games did not choose chaat, so \\(6 + 4 = 10\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-OVERLAP:w2-D",
        "description": "Chose \\(4\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Counted only the pupils who chose both stalls; the \\(6\\) who chose chaat alone chose chaat too, so \\(6 + 4 = 10\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "question": "Rohan wears one shirt and one cap. How many outfits can he make? Choices: shirt \\(2\\), cap \\(3\\)",
    "options": [
      {
        "text": "\\(6\\) outfits",
        "correct": true,
        "feedback": "Correct. Each of the \\(2\\) shirts goes with each of the \\(3\\) caps, so there are \\(2 × 3 = 6\\) outfits."
      },
      {
        "text": "\\(12\\) outfits",
        "correct": false,
        "feedback": "Chose \\(12\\) outfits. Counted each outfit twice, once with the shirt first and once with the cap first; an outfit is one shirt with one cap, so there are \\(2 × 3 = 6\\) outfits.",
        "misconceptionId": "G7-COUNT:w3-B"
      },
      {
        "text": "\\(5\\) outfits",
        "correct": false,
        "feedback": "Chose \\(5\\) outfits. Added the \\(2\\) shirts and the \\(3\\) caps \\((2 + 3 = 5)\\); every shirt can be worn with every cap, so there are \\(2 × 3 = 6\\) outfits.",
        "misconceptionId": "G7-PRODRULE:w3-C"
      },
      {
        "text": "\\(3\\) outfits",
        "correct": false,
        "feedback": "Chose \\(3\\) outfits. Counted only the caps; each cap can go with either of the \\(2\\) shirts, so there are \\(2 × 3 = 6\\) outfits.",
        "misconceptionId": "G7-COUNT:w3-D"
      }
    ],
    "retryHint": "Write the \\(3\\) caps next to the first shirt, then next to the second shirt, and count the pairs.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:w3-B",
        "description": "Chose \\(12\\) outfits",
        "rootCause": "Counting Off-By-One — Counted each outfit twice, once with the shirt first and once with the cap first; an outfit is one shirt with one cap, so there are \\(2 × 3 = 6\\) outfits.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-PRODRULE:w3-C",
        "description": "Chose \\(5\\) outfits",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(2\\) shirts and the \\(3\\) caps \\((2 + 3 = 5)\\); every shirt can be worn with every cap, so there are \\(2 × 3 = 6\\) outfits.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G7-COUNT:w3-D",
        "description": "Chose \\(3\\) outfits",
        "rootCause": "Counting Off-By-One — Counted only the caps; each cap can go with either of the \\(2\\) shirts, so there are \\(2 × 3 = 6\\) outfits.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Deduction",
    "question": "Tara gave \\(5\\) stickers to a friend and now has \\(8\\) stickers left. How many stickers did she have at first?",
    "options": [
      {
        "text": "\\(3\\) stickers",
        "correct": false,
        "feedback": "Chose \\(3\\) stickers. Took the \\(5\\) away from the \\(8\\) left; Tara gave those \\(5\\) stickers away, so they were hers at first and are added back, \\(8 + 5 = 13\\) stickers.",
        "misconceptionId": "G7-WORKBACK:w4-A"
      },
      {
        "text": "\\(18\\) stickers",
        "correct": false,
        "feedback": "Chose \\(18\\) stickers. Added the \\(5\\) stickers twice \\((8 + 5 + 5 = 18)\\); she gave away \\(5\\) stickers once, so \\(8 + 5 = 13\\) stickers.",
        "misconceptionId": "G7-PRODRULE:w4-B"
      },
      {
        "text": "\\(40\\) stickers",
        "correct": false,
        "feedback": "Chose \\(40\\) stickers. Multiplied the \\(8\\) by \\(5\\); giving stickers away takes some off, so it is undone by adding them back, \\(8 + 5 = 13\\) stickers.",
        "misconceptionId": "G7-WORKBACK:w4-C"
      },
      {
        "text": "\\(13\\) stickers",
        "correct": true,
        "feedback": "Correct. She has \\(8\\) left after giving \\(5\\) away, so at first she had \\(8 + 5 = 13\\) stickers."
      }
    ],
    "retryHint": "Put the \\(5\\) stickers she gave away back with the \\(8\\) she has left.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORKBACK:w4-A",
        "description": "Chose \\(3\\) stickers",
        "rootCause": "Inverse Operation Not Used When Working Back — Took the \\(5\\) away from the \\(8\\) left; Tara gave those \\(5\\) stickers away, so they were hers at first and are added back, \\(8 + 5 = 13\\) stickers.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G7-PRODRULE:w4-B",
        "description": "Chose \\(18\\) stickers",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(5\\) stickers twice \\((8 + 5 + 5 = 18)\\); she gave away \\(5\\) stickers once, so \\(8 + 5 = 13\\) stickers.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G7-WORKBACK:w4-C",
        "description": "Chose \\(40\\) stickers",
        "rootCause": "Inverse Operation Not Used When Working Back — Multiplied the \\(8\\) by \\(5\\); giving stickers away takes some off, so it is undone by adding them back, \\(8 + 5 = 13\\) stickers.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "question": "Asha, Binu, Chitra and Dev are four friends. How many different pairs of two friends can be made? List: Asha, Binu, Chitra, Dev",
    "options": [
      {
        "text": "\\(12\\) pairs",
        "correct": false,
        "feedback": "Chose \\(12\\) pairs. Counted Asha with Binu and Binu with Asha as two pairs \\((4 × 3 = 12)\\); they are the same two friends, so \\(12 ÷ 2 = 6\\) pairs.",
        "misconceptionId": "G7-ORDERMATTERS:w5-A"
      },
      {
        "text": "\\(6\\) pairs",
        "correct": true,
        "feedback": "Correct. Asha pairs with \\(3\\) friends, Binu with the \\(2\\) after him and Chitra with Dev, so \\(3 + 2 + 1 = 6\\) pairs."
      },
      {
        "text": "\\(4\\) pairs",
        "correct": false,
        "feedback": "Chose \\(4\\) pairs. Counted the friends, not the pairs; Asha pairs with \\(3\\) friends, Binu with the \\(2\\) after him and Chitra with Dev, so \\(3 + 2 + 1 = 6\\) pairs.",
        "misconceptionId": "G7-COUNT:w5-C"
      },
      {
        "text": "\\(16\\) pairs",
        "correct": false,
        "feedback": "Chose \\(16\\) pairs. Paired each of the \\(4\\) friends with all \\(4\\) friends \\((4 × 4 = 16)\\), which pairs a friend with themselves and counts each pair twice; the pairs are \\(3 + 2 + 1 = 6\\).",
        "misconceptionId": "G7-PAIRS:w5-D"
      }
    ],
    "retryHint": "Write Asha with each friend after her, then Binu with each friend after him, and so on.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ORDERMATTERS:w5-A",
        "description": "Chose \\(12\\) pairs",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Counted Asha with Binu and Binu with Asha as two pairs \\((4 × 3 = 12)\\); they are the same two friends, so \\(12 ÷ 2 = 6\\) pairs.",
        "remediation": "Read whether order matters. If AB and BA are the same, count each pair once (divide ordered counts by 2). If order matters, count both."
      },
      {
        "misconceptionId": "G7-COUNT:w5-C",
        "description": "Chose \\(4\\) pairs",
        "rootCause": "Counting Off-By-One — Counted the friends, not the pairs; Asha pairs with \\(3\\) friends, Binu with the \\(2\\) after him and Chitra with Dev, so \\(3 + 2 + 1 = 6\\) pairs.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-PAIRS:w5-D",
        "description": "Chose \\(16\\) pairs",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Paired each of the \\(4\\) friends with all \\(4\\) friends \\((4 × 4 = 16)\\), which pairs a friend with themselves and counts each pair twice; the pairs are \\(3 + 2 + 1 = 6\\).",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "question": "A spinner has \\(5\\) equal sections numbered \\(1\\) to \\(5\\). Find the probability of an odd number.",
    "options": [
      {
        "text": "\\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{5}\\). Counted the even sections \\(2\\) and \\(4\\); the question asks for an odd number, and \\(1\\), \\(3\\) and \\(5\\) are odd, so \\(3\\) of the \\(5\\) sections count and the probability is \\(\\frac{3}{5}\\).",
        "misconceptionId": "G7-WRONGQ:w6-A"
      },
      {
        "text": "\\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\). Took odd and even as equally likely; the sections \\(1\\) to \\(5\\) hold \\(3\\) odd numbers and only \\(2\\) even ones, so the probability is \\(\\frac{3}{5}\\).",
        "misconceptionId": "G7-INCOMPLETE:w6-B"
      },
      {
        "text": "\\(\\frac{3}{5}\\)",
        "correct": true,
        "feedback": "Correct. The odd sections are \\(1\\), \\(3\\) and \\(5\\), which is \\(3\\) of the \\(5\\) equal sections, so the probability is \\(\\frac{3}{5}\\)."
      },
      {
        "text": "\\(\\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{5}\\). Gave the probability of one section; three sections are odd, so the probability is \\(\\frac{3}{5}\\).",
        "misconceptionId": "G7-PARITY:w6-D"
      }
    ],
    "retryHint": "Write the numbers \\(1\\) to \\(5\\) and mark the odd ones.",
    "backward": "Chapter 12 probability from a list of equally likely outcomes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:w6-A",
        "description": "Chose \\(\\frac{2}{5}\\)",
        "rootCause": "Wrong Value Reported — Counted the even sections \\(2\\) and \\(4\\); the question asks for an odd number, and \\(1\\), \\(3\\) and \\(5\\) are odd, so \\(3\\) of the \\(5\\) sections count and the probability is \\(\\frac{3}{5}\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w6-B",
        "description": "Chose \\(\\frac{1}{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took odd and even as equally likely; the sections \\(1\\) to \\(5\\) hold \\(3\\) odd numbers and only \\(2\\) even ones, so the probability is \\(\\frac{3}{5}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-PARITY:w6-D",
        "description": "Chose \\(\\frac{1}{5}\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Gave the probability of one section; three sections are odd, so the probability is \\(\\frac{3}{5}\\).",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Systematic listing and fence-post",
    "question": "Seven posts stand in a row along a fence. How many gaps lie between neighbouring posts?",
    "options": [
      {
        "text": "\\(7\\) gaps",
        "correct": false,
        "feedback": "Chose \\(7\\) gaps. Gave one gap to each post; the last post has no gap after it, so \\(7 − 1 = 6\\) gaps.",
        "misconceptionId": "G7-RULE:w7-A"
      },
      {
        "text": "\\(5\\) gaps",
        "correct": false,
        "feedback": "Chose \\(5\\) gaps. Took away both end posts before counting; the end posts still bound gaps, so there are \\(7 − 1 = 6\\) gaps.",
        "misconceptionId": "G7-OVERLAP:w7-B"
      },
      {
        "text": "\\(8\\) gaps",
        "correct": false,
        "feedback": "Chose \\(8\\) gaps. Added a gap at each end of the fence; a gap lies only between two posts, so there are \\(7 − 1 = 6\\) gaps.",
        "misconceptionId": "G7-INCOMPLETE:w7-C"
      },
      {
        "text": "\\(6\\) gaps",
        "correct": true,
        "feedback": "Correct. Each gap joins two neighbouring posts, so a row of \\(7\\) posts has \\(7 − 1 = 6\\) gaps."
      }
    ],
    "retryHint": "Draw a row of posts and mark each space between two neighbours.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RULE:w7-A",
        "description": "Chose \\(7\\) gaps",
        "rootCause": "Sequence Rule Misread — Gave one gap to each post; the last post has no gap after it, so \\(7 − 1 = 6\\) gaps.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G7-OVERLAP:w7-B",
        "description": "Chose \\(5\\) gaps",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took away both end posts before counting; the end posts still bound gaps, so there are \\(7 − 1 = 6\\) gaps.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w7-C",
        "description": "Chose \\(8\\) gaps",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added a gap at each end of the fence; a gap lies only between two posts, so there are \\(7 − 1 = 6\\) gaps.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "question": "A group has \\(14\\) pupils and \\(5\\) of them wear spectacles. How many pupils do not wear spectacles?",
    "options": [
      {
        "text": "\\(9\\) pupils",
        "correct": true,
        "feedback": "Correct. The pupils who do not wear spectacles are the whole group without those who do, so \\(14 − 5 = 9\\) pupils."
      },
      {
        "text": "\\(5\\) pupils",
        "correct": false,
        "feedback": "Chose \\(5\\) pupils. Gave the pupils who do wear spectacles; the question asks for the others, so \\(14 − 5 = 9\\) pupils.",
        "misconceptionId": "G7-WRONGQ:w8-B"
      },
      {
        "text": "\\(7\\) pupils",
        "correct": false,
        "feedback": "Chose \\(7\\) pupils. Shared the group into two equal halves; the pupils with spectacles are \\(5\\), not half of them, so \\(14 − 5 = 9\\) pupils.",
        "misconceptionId": "G7-REPEAT:w8-C"
      },
      {
        "text": "\\(19\\) pupils",
        "correct": false,
        "feedback": "Chose \\(19\\) pupils. Added the \\(14\\) and the \\(5\\); the pupils with spectacles are part of the \\(14\\), so take them away: \\(14 − 5 = 9\\) pupils.",
        "misconceptionId": "G7-PRODRULE:w8-D"
      }
    ],
    "retryHint": "Take the pupils who wear spectacles away from the whole group.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:w8-B",
        "description": "Chose \\(5\\) pupils",
        "rootCause": "Wrong Value Reported — Gave the pupils who do wear spectacles; the question asks for the others, so \\(14 − 5 = 9\\) pupils.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-REPEAT:w8-C",
        "description": "Chose \\(7\\) pupils",
        "rootCause": "Repeating Pattern Position Miscounted — Shared the group into two equal halves; the pupils with spectacles are \\(5\\), not half of them, so \\(14 − 5 = 9\\) pupils.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G7-PRODRULE:w8-D",
        "description": "Chose \\(19\\) pupils",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(14\\) and the \\(5\\); the pupils with spectacles are part of the \\(14\\), so take them away: \\(14 − 5 = 9\\) pupils.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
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
    "question": "How many two-digit numbers have digits that add to \\(13\\)?",
    "options": [
      {
        "text": "\\(13\\) numbers",
        "correct": false,
        "feedback": "Chose \\(13\\) numbers. Used the sum as the count; the numbers are \\(49\\), \\(58\\), \\(67\\), \\(76\\), \\(85\\) and \\(94\\), which is \\(6\\) numbers.",
        "misconceptionId": "G7-OTHER:d1-A"
      },
      {
        "text": "\\(6\\) numbers",
        "correct": true,
        "feedback": "Correct. The tens digit runs from \\(4\\) to \\(9\\) and the units digit makes \\(13\\): \\(49\\), \\(58\\), \\(67\\), \\(76\\), \\(85\\) and \\(94\\), which is \\(6\\) numbers."
      },
      {
        "text": "\\(7\\) numbers",
        "correct": false,
        "feedback": "Chose \\(7\\) numbers. Let the tens digit be \\(3\\) with units digit \\(10\\); a digit is at most \\(9\\), so the tens digit starts at \\(4\\) and there are \\(6\\) numbers.",
        "misconceptionId": "G7-ATLEAST:d1-C"
      },
      {
        "text": "\\(3\\) numbers",
        "correct": false,
        "feedback": "Chose \\(3\\) numbers. Counted each pair of digits once (\\(4\\) and \\(9\\), \\(5\\) and \\(8\\), \\(6\\) and \\(7\\)); \\(49\\) and \\(94\\) are different numbers, so each pair gives two and there are \\(6\\) numbers.",
        "misconceptionId": "G7-REPEATRULE:d1-D"
      }
    ],
    "backward": "No Stage 8 objective covers listing the numbers that fit a digit rule; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d1-A",
        "description": "Chose \\(13\\) numbers",
        "rootCause": "Not Yet Grouped (Grade 7) — Used the sum as the count; the numbers are \\(49\\), \\(58\\), \\(67\\), \\(76\\), \\(85\\) and \\(94\\), which is \\(6\\) numbers.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-ATLEAST:d1-C",
        "description": "Chose \\(7\\) numbers",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Let the tens digit be \\(3\\) with units digit \\(10\\); a digit is at most \\(9\\), so the tens digit starts at \\(4\\) and there are \\(6\\) numbers.",
        "remediation": "At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other."
      },
      {
        "misconceptionId": "G7-REPEATRULE:d1-D",
        "description": "Chose \\(3\\) numbers",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Counted each pair of digits once (\\(4\\) and \\(9\\), \\(5\\) and \\(8\\), \\(6\\) and \\(7\\)); \\(49\\) and \\(94\\) are different numbers, so each pair gives two and there are \\(6\\) numbers.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "question": "At a fair, \\(50\\) pupils were asked about two stalls. How many visited both stalls? Venn: only chaat \\(17\\), both ☐, only games \\(14\\), neither \\(7\\)",
    "options": [
      {
        "text": "\\(38\\) pupils",
        "correct": false,
        "feedback": "Chose \\(38\\) pupils. Added the three regions that are shown \\((17 + 14 + 7 = 38)\\) and stopped; they are the pupils outside the overlap, so the overlap is \\(50 − 38 = 12\\) pupils.",
        "misconceptionId": "G7-OVERLAP:d2-A"
      },
      {
        "text": "\\(26\\) pupils",
        "correct": false,
        "feedback": "Chose \\(26\\) pupils. Took away only the \\(17\\) who visited chaat alone and the \\(7\\) who visited neither \\((50 − 17 − 7 = 26)\\), which still counts the \\(14\\) who visited only games; they are not in both, so \\(26 − 14 = 12\\) pupils.",
        "misconceptionId": "G7-OVERLAP:d2-B"
      },
      {
        "text": "\\(19\\) pupils",
        "correct": false,
        "feedback": "Chose \\(19\\) pupils. Took the \\(17\\) and the \\(14\\) away from \\(50\\) and forgot the \\(7\\) who visited neither stall; those \\(7\\) are not in the overlap either, so \\(50 − 17 − 14 − 7 = 12\\) pupils.",
        "misconceptionId": "G7-OVERLAP:d2-C"
      },
      {
        "text": "\\(12\\) pupils",
        "correct": true,
        "feedback": "Correct. The four regions add up to the \\(50\\) pupils, so the overlap is \\(50 − 17 − 14 − 7 = 12\\) pupils."
      }
    ],
    "backward": "No Stage 8 objective covers counting; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:d2-A",
        "description": "Chose \\(38\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the three regions that are shown \\((17 + 14 + 7 = 38)\\) and stopped; they are the pupils outside the overlap, so the overlap is \\(50 − 38 = 12\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-OVERLAP:d2-B",
        "description": "Chose \\(26\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took away only the \\(17\\) who visited chaat alone and the \\(7\\) who visited neither \\((50 − 17 − 7 = 26)\\), which still counts the \\(14\\) who visited only games; they are not in both, so \\(26 − 14 = 12\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-OVERLAP:d2-C",
        "description": "Chose \\(19\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the \\(17\\) and the \\(14\\) away from \\(50\\) and forgot the \\(7\\) who visited neither stall; those \\(7\\) are not in the overlap either, so \\(50 − 17 − 14 − 7 = 12\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "question": "A tea stall sells snacks and drinks. Asha picks one snack and one drink. How many menus can she make? Choices: snack \\(5\\), drink \\(3\\)",
    "options": [
      {
        "text": "\\(30\\) menus",
        "correct": false,
        "feedback": "Chose \\(30\\) menus. Counted each menu twice, once as snack then drink and once as drink then snack; a menu is one snack with one drink, so there are \\(5 × 3 = 15\\) menus.",
        "misconceptionId": "G7-COUNT:d3-A"
      },
      {
        "text": "\\(8\\) menus",
        "correct": false,
        "feedback": "Chose \\(8\\) menus. Added the \\(5\\) snacks and the \\(3\\) drinks \\((5 + 3 = 8)\\); each snack goes with every drink, so there are \\(5 × 3 = 15\\) menus.",
        "misconceptionId": "G7-PRODRULE:d3-B"
      },
      {
        "text": "\\(15\\) menus",
        "correct": true,
        "feedback": "Correct. Each of the \\(5\\) snacks goes with each of the \\(3\\) drinks, so there are \\(5 × 3 = 15\\) menus."
      },
      {
        "text": "\\(5\\) menus",
        "correct": false,
        "feedback": "Chose \\(5\\) menus. Counted only the snacks; each snack can go with any of the \\(3\\) drinks, so there are \\(5 × 3 = 15\\) menus.",
        "misconceptionId": "G7-COUNT:d3-D"
      }
    ],
    "backward": "No Stage 8 objective covers counting the choices of two stages; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d3-A",
        "description": "Chose \\(30\\) menus",
        "rootCause": "Counting Off-By-One — Counted each menu twice, once as snack then drink and once as drink then snack; a menu is one snack with one drink, so there are \\(5 × 3 = 15\\) menus.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-PRODRULE:d3-B",
        "description": "Chose \\(8\\) menus",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(5\\) snacks and the \\(3\\) drinks \\((5 + 3 = 8)\\); each snack goes with every drink, so there are \\(5 × 3 = 15\\) menus.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G7-COUNT:d3-D",
        "description": "Chose \\(5\\) menus",
        "rootCause": "Counting Off-By-One — Counted only the snacks; each snack can go with any of the \\(3\\) drinks, so there are \\(5 × 3 = 15\\) menus.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Deduction",
    "question": "Use the two clues. Which statement must be true? Clues: \\(1\\)) Asha has more stickers than Binu; \\(2\\)) Binu has \\(5\\) stickers",
    "options": [
      {
        "text": "Asha has more than \\(5\\) stickers",
        "correct": true,
        "feedback": "Correct. Binu has \\(5\\) stickers and Asha has more than Binu, so Asha has more than \\(5\\) stickers whatever her exact number is."
      },
      {
        "text": "Asha has at least \\(7\\) stickers",
        "correct": false,
        "feedback": "Chose Asha has at least \\(7\\) stickers. This claims more than the clues give; Asha could have exactly \\(6\\) stickers, so only more than \\(5\\) stickers holds in every case.",
        "misconceptionId": "G7-CASEWORK:d4-B"
      },
      {
        "text": "Asha has \\(4\\) stickers",
        "correct": false,
        "feedback": "Chose Asha has \\(4\\) stickers. Swapped the two children; Asha has more than Binu's \\(5\\) stickers, not fewer.",
        "misconceptionId": "G7-SWAP:d4-C"
      },
      {
        "text": "Asha has \\(6\\) stickers",
        "correct": false,
        "feedback": "Chose Asha has \\(6\\) stickers. \\(6\\) is one number Asha could have, but she could also have \\(7\\) or \\(8\\); a statement that must be true holds for every number the clues allow, so only more than \\(5\\) stickers does.",
        "misconceptionId": "G7-MUSTMAY:d4-D"
      }
    ],
    "backward": "No Stage 8 objective covers deciding what must be true; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CASEWORK:d4-B",
        "description": "Chose Asha has at least \\(7\\) stickers",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — This claims more than the clues give; Asha could have exactly \\(6\\) stickers, so only more than \\(5\\) stickers holds in every case.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G7-SWAP:d4-C",
        "description": "Chose Asha has \\(4\\) stickers",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two children; Asha has more than Binu's \\(5\\) stickers, not fewer.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G7-MUSTMAY:d4-D",
        "description": "Chose Asha has \\(6\\) stickers",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — \\(6\\) is one number Asha could have, but she could also have \\(7\\) or \\(8\\); a statement that must be true holds for every number the clues allow, so only more than \\(5\\) stickers does.",
        "remediation": "A statement must be true only if every case that fits the facts makes it true. If one allowed case breaks it, it only may be true."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "question": "Six friends at a kabaddi camp shake hands once with each other, one handshake for each pair of friends. How many handshakes are there? List: Asha, Binu, Chitra, Dev, Esha, Farid",
    "options": [
      {
        "text": "\\(30\\) handshakes",
        "correct": false,
        "feedback": "Chose \\(30\\) handshakes. Counted each friend with every other friend \\((6 × 5 = 30)\\), so each handshake twice; a handshake joins two friends, so \\(30 ÷ 2 = 15\\) handshakes.",
        "misconceptionId": "G7-COUNT:d5-A"
      },
      {
        "text": "\\(36\\) handshakes",
        "correct": false,
        "feedback": "Chose \\(36\\) handshakes. Let every friend shake hands with all \\(6\\) friends \\((6 × 6 = 36)\\), including themselves; each friend shakes hands with \\(5\\) others, and each handshake is shared by two friends, so \\(15\\) handshakes.",
        "misconceptionId": "G7-OTHER:d5-B"
      },
      {
        "text": "\\(21\\) handshakes",
        "correct": false,
        "feedback": "Chose \\(21\\) handshakes. Added \\(6 + 5 + 4 + 3 + 2 + 1 = 21\\), but the first friend shakes hands with \\(5\\) others, not \\(6\\); the list starts at \\(5\\), so \\(5 + 4 + 3 + 2 + 1 = 15\\) handshakes.",
        "misconceptionId": "G7-OTHER:d5-C"
      },
      {
        "text": "\\(15\\) handshakes",
        "correct": true,
        "feedback": "Correct. In an organised list, Asha shakes hands with \\(5\\) friends, Binu with the \\(4\\) after him, and so on, so \\(5 + 4 + 3 + 2 + 1 = 15\\) handshakes."
      }
    ],
    "backward": "No Stage 8 objective covers counting pairs and handshakes; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d5-A",
        "description": "Chose \\(30\\) handshakes",
        "rootCause": "Counting Off-By-One — Counted each friend with every other friend \\((6 × 5 = 30)\\), so each handshake twice; a handshake joins two friends, so \\(30 ÷ 2 = 15\\) handshakes.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-OTHER:d5-B",
        "description": "Chose \\(36\\) handshakes",
        "rootCause": "Not Yet Grouped (Grade 7) — Let every friend shake hands with all \\(6\\) friends \\((6 × 6 = 36)\\), including themselves; each friend shakes hands with \\(5\\) others, and each handshake is shared by two friends, so \\(15\\) handshakes.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OTHER:d5-C",
        "description": "Chose \\(21\\) handshakes",
        "rootCause": "Not Yet Grouped (Grade 7) — Added \\(6 + 5 + 4 + 3 + 2 + 1 = 21\\), but the first friend shakes hands with \\(5\\) others, not \\(6\\); the list starts at \\(5\\), so \\(5 + 4 + 3 + 2 + 1 = 15\\) handshakes.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "question": "Two fair dice are rolled. Find the probability that the sum is \\(5\\).",
    "options": [
      {
        "text": "\\(\\frac{1}{18}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{18}\\). Counted (\\(1\\), \\(4\\)) and (\\(2\\), \\(3\\)) once each; the dice are different, so (\\(4\\), \\(1\\)) and (\\(3\\), \\(2\\)) are outcomes too, which makes \\(4\\) of the \\(36\\) outcomes and \\(\\frac{4}{36} = \\frac{1}{9}\\).",
        "misconceptionId": "G7-REPEATRULE:d6-A"
      },
      {
        "text": "\\(\\frac{1}{9}\\)",
        "correct": true,
        "feedback": "Correct. The sum is \\(5\\) for (\\(1\\), \\(4\\)), (\\(2\\), \\(3\\)), (\\(3\\), \\(2\\)) and (\\(4\\), \\(1\\)), which is \\(4\\) of the \\(6 × 6 = 36\\) outcomes, so the probability is \\(\\frac{4}{36} = \\frac{1}{9}\\)."
      },
      {
        "text": "\\(\\frac{8}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{9}\\). Gave the probability that the sum is not \\(5\\) (\\(32\\) of \\(36\\)); the question asks for a sum of \\(5\\), which is \\(4\\) of \\(36\\), so \\(\\frac{1}{9}\\).",
        "misconceptionId": "G7-WRONGQ:d6-C"
      },
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\). Took the total as \\(6 + 6 = 12\\) outcomes; two dice give \\(6 × 6 = 36\\) outcomes, so the probability is \\(\\frac{4}{36} = \\frac{1}{9}\\).",
        "misconceptionId": "G7-PROBTOTAL:d6-D"
      }
    ],
    "backward": "Chapter 12 probability from a list of equally likely outcomes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REPEATRULE:d6-A",
        "description": "Chose \\(\\frac{1}{18}\\)",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Counted (\\(1\\), \\(4\\)) and (\\(2\\), \\(3\\)) once each; the dice are different, so (\\(4\\), \\(1\\)) and (\\(3\\), \\(2\\)) are outcomes too, which makes \\(4\\) of the \\(36\\) outcomes and \\(\\frac{4}{36} = \\frac{1}{9}\\).",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G7-WRONGQ:d6-C",
        "description": "Chose \\(\\frac{8}{9}\\)",
        "rootCause": "Wrong Value Reported — Gave the probability that the sum is not \\(5\\) (\\(32\\) of \\(36\\)); the question asks for a sum of \\(5\\), which is \\(4\\) of \\(36\\), so \\(\\frac{1}{9}\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d6-D",
        "description": "Chose \\(\\frac{1}{3}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Took the total as \\(6 + 6 = 12\\) outcomes; two dice give \\(6 × 6 = 36\\) outcomes, so the probability is \\(\\frac{4}{36} = \\frac{1}{9}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Systematic listing and fence-post",
    "question": "A fence \\(40\\) m long has a post at each end and one every \\(4\\) m. How many posts are there?",
    "options": [
      {
        "text": "\\(11\\) posts",
        "correct": true,
        "feedback": "Correct. The \\(40\\) m splits into \\(40 ÷ 4 = 10\\) gaps, and a row with a post at both ends has one more post than gaps, so \\(10 + 1 = 11\\) posts."
      },
      {
        "text": "\\(12\\) posts",
        "correct": false,
        "feedback": "Chose \\(12\\) posts. Added a post at each end after counting the \\(10\\) gaps; the end posts are already counted, so there is only \\(1\\) more than the gaps and \\(10 + 1 = 11\\) posts.",
        "misconceptionId": "G7-COUNT:d7-B"
      },
      {
        "text": "\\(10\\) posts",
        "correct": false,
        "feedback": "Chose \\(10\\) posts. Divided \\(40 ÷ 4 = 10\\), which counts the gaps; the first post stands before the first gap, so there are \\(10 + 1 = 11\\) posts.",
        "misconceptionId": "G7-COUNT:d7-C"
      },
      {
        "text": "\\(9\\) posts",
        "correct": false,
        "feedback": "Chose \\(9\\) posts. Took one away from the \\(10\\) gaps; each gap has a post at its end and one more stands at the start, so there are \\(10 + 1 = 11\\) posts.",
        "misconceptionId": "G7-WORKBACK:d7-D"
      }
    ],
    "backward": "No Stage 8 objective covers counting posts and gaps along a line; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d7-B",
        "description": "Chose \\(12\\) posts",
        "rootCause": "Counting Off-By-One — Added a post at each end after counting the \\(10\\) gaps; the end posts are already counted, so there is only \\(1\\) more than the gaps and \\(10 + 1 = 11\\) posts.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-COUNT:d7-C",
        "description": "Chose \\(10\\) posts",
        "rootCause": "Counting Off-By-One — Divided \\(40 ÷ 4 = 10\\), which counts the gaps; the first post stands before the first gap, so there are \\(10 + 1 = 11\\) posts.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-WORKBACK:d7-D",
        "description": "Chose \\(9\\) posts",
        "rootCause": "Inverse Operation Not Used When Working Back — Took one away from the \\(10\\) gaps; each gap has a post at its end and one more stands at the start, so there are \\(10 + 1 = 11\\) posts.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "question": "A board is a \\(3\\) by \\(3\\) grid of small squares. How many squares of any size, with sides along the grid lines, can you find?",
    "options": [
      {
        "text": "\\(13\\) squares",
        "correct": false,
        "feedback": "Chose \\(13\\) squares. Counted the \\(9\\) small squares and the \\(4\\) squares of side \\(2\\) and left out the square that is the whole board; it counts too, so \\(9 + 4 + 1 = 14\\) squares.",
        "misconceptionId": "G7-COUNT:d8-A"
      },
      {
        "text": "\\(9\\) squares",
        "correct": false,
        "feedback": "Chose \\(9\\) squares. Counted only the \\(9\\) small squares; squares made of \\(4\\) small squares and of \\(9\\) small squares count too, so \\(9 + 4 + 1 = 14\\) squares.",
        "misconceptionId": "G7-COUNT:d8-B"
      },
      {
        "text": "\\(14\\) squares",
        "correct": true,
        "feedback": "Correct. Split by size: \\(9\\) small squares, \\(4\\) squares of side \\(2\\) and \\(1\\) square of side \\(3\\), and no square is in two cases, so \\(9 + 4 + 1 = 14\\) squares."
      },
      {
        "text": "\\(15\\) squares",
        "correct": false,
        "feedback": "Chose \\(15\\) squares. Counted the whole board twice, once as a square of side \\(3\\) and once as the board itself; it is one square, so \\(9 + 4 + 1 = 14\\) squares.",
        "misconceptionId": "G7-COUNT:d8-D"
      }
    ],
    "backward": "No Stage 8 objective covers counting; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d8-A",
        "description": "Chose \\(13\\) squares",
        "rootCause": "Counting Off-By-One — Counted the \\(9\\) small squares and the \\(4\\) squares of side \\(2\\) and left out the square that is the whole board; it counts too, so \\(9 + 4 + 1 = 14\\) squares.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-COUNT:d8-B",
        "description": "Chose \\(9\\) squares",
        "rootCause": "Counting Off-By-One — Counted only the \\(9\\) small squares; squares made of \\(4\\) small squares and of \\(9\\) small squares count too, so \\(9 + 4 + 1 = 14\\) squares.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-COUNT:d8-D",
        "description": "Chose \\(15\\) squares",
        "rootCause": "Counting Off-By-One — Counted the whole board twice, once as a square of side \\(3\\) and once as the board itself; it is one square, so \\(9 + 4 + 1 = 14\\) squares.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "question": "A school trip plan has one bus, one day and one guide. How many plans are there? Choices: bus \\(3\\), day \\(2\\), guide \\(4\\)",
    "options": [
      {
        "text": "\\(9\\) plans",
        "correct": false,
        "feedback": "Chose \\(9\\) plans. Added the \\(3\\) buses, \\(2\\) days and \\(4\\) guides \\((3 + 2 + 4 = 9)\\); every bus goes with every day and every guide, so there are \\(3 × 2 × 4 = 24\\) plans.",
        "misconceptionId": "G7-PRODRULE:d9-A"
      },
      {
        "text": "\\(6\\) plans",
        "correct": false,
        "feedback": "Chose \\(6\\) plans. Left out the guides and counted only \\(3 × 2\\); each of those \\(6\\) can have any of the \\(4\\) guides, so there are \\(3 × 2 × 4 = 24\\) plans.",
        "misconceptionId": "G7-COUNT:d9-B"
      },
      {
        "text": "\\(24\\) plans",
        "correct": true,
        "feedback": "Correct. Each of the \\(3\\) buses goes with each of the \\(2\\) days, giving \\(6\\) pairs, and each pair goes with each of the \\(4\\) guides, so there are \\(3 × 2 × 4 = 24\\) plans."
      },
      {
        "text": "\\(20\\) plans",
        "correct": false,
        "feedback": "Chose \\(20\\) plans. Added the \\(3\\) buses and the \\(2\\) days \\((3 + 2 = 5)\\) and then multiplied by the \\(4\\) guides; every bus goes with every day, so the buses and days make \\(3 × 2 = 6\\) pairs and there are \\(6 × 4 = 24\\) plans.",
        "misconceptionId": "G7-PRODRULE:d9-D"
      }
    ],
    "backward": "No Stage 8 objective covers counting the choices of three or four stages; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PRODRULE:d9-A",
        "description": "Chose \\(9\\) plans",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(3\\) buses, \\(2\\) days and \\(4\\) guides \\((3 + 2 + 4 = 9)\\); every bus goes with every day and every guide, so there are \\(3 × 2 × 4 = 24\\) plans.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G7-COUNT:d9-B",
        "description": "Chose \\(6\\) plans",
        "rootCause": "Counting Off-By-One — Left out the guides and counted only \\(3 × 2\\); each of those \\(6\\) can have any of the \\(4\\) guides, so there are \\(3 × 2 × 4 = 24\\) plans.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-PRODRULE:d9-D",
        "description": "Chose \\(20\\) plans",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(3\\) buses and the \\(2\\) days \\((3 + 2 = 5)\\) and then multiplied by the \\(4\\) guides; every bus goes with every day, so the buses and days make \\(3 × 2 = 6\\) pairs and there are \\(6 × 4 = 24\\) plans.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Deduction",
    "question": "A rule says: if a number ends in \\(0\\), then it is a multiple of \\(5\\). Which statement says the same thing?",
    "options": [
      {
        "text": "If a number is a multiple of \\(5\\), then it ends in \\(0\\)",
        "correct": false,
        "feedback": "Chose If a number is a multiple of \\(5\\), then it ends in \\(0\\). Turned the rule round; \\(15\\) is a multiple of \\(5\\) and does not end in \\(0\\), so this says something different.",
        "misconceptionId": "G7-MULTIPLES:d10-A"
      },
      {
        "text": "If a number does not end in \\(0\\), then it is not a multiple of \\(5\\)",
        "correct": false,
        "feedback": "Chose If a number does not end in \\(0\\), then it is not a multiple of \\(5\\). Kept the order and only made both parts negative; \\(15\\) does not end in \\(0\\) and is a multiple of \\(5\\), so this fails.",
        "misconceptionId": "G7-OVERLAP:d10-B"
      },
      {
        "text": "If a number is not a multiple of \\(5\\), then it ends in \\(0\\)",
        "correct": false,
        "feedback": "Chose If a number is not a multiple of \\(5\\), then it ends in \\(0\\). Made only the first part negative; \\(7\\) is not a multiple of \\(5\\) and does not end in \\(0\\), so this fails.",
        "misconceptionId": "G7-SIGN:d10-C"
      },
      {
        "text": "If a number is not a multiple of \\(5\\), then it does not end in \\(0\\)",
        "correct": true,
        "feedback": "Correct. Every number that ends in \\(0\\) is a multiple of \\(5\\), so a number that is not a multiple of \\(5\\) cannot end in \\(0\\); this says the same thing as the rule."
      }
    ],
    "backward": "No Stage 8 objective covers saying an if-then rule in another way; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MULTIPLES:d10-A",
        "description": "Chose If a number is a multiple of \\(5\\), then it ends in \\(0\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Turned the rule round; \\(15\\) is a multiple of \\(5\\) and does not end in \\(0\\), so this says something different.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G7-OVERLAP:d10-B",
        "description": "Chose If a number does not end in \\(0\\), then it is not a multiple of \\(5\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Kept the order and only made both parts negative; \\(15\\) does not end in \\(0\\) and is a multiple of \\(5\\), so this fails.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-SIGN:d10-C",
        "description": "Chose If a number is not a multiple of \\(5\\), then it ends in \\(0\\)",
        "rootCause": "Sign Error (Negative Numbers) — Made only the first part negative; \\(7\\) is not a multiple of \\(5\\) and does not end in \\(0\\), so this fails.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "question": "A committee of \\(3\\) is chosen from \\(6\\) pupils. Asha must be on it. The order does not matter. How many committees are possible? List: Asha, Binu, Chitra, Dev, Esha, Farid",
    "options": [
      {
        "text": "\\(20\\) committees",
        "correct": false,
        "feedback": "Chose \\(20\\) committees. Counted the \\(2\\) other members in order \\((5 × 4 = 20)\\); a committee has no order, so each pair of members was counted twice and \\(20 ÷ 2 = 10\\) committees.",
        "misconceptionId": "G7-ORDERMATTERS:d11-A"
      },
      {
        "text": "\\(10\\) committees",
        "correct": true,
        "feedback": "Correct. Asha is on it, so choose \\(2\\) more from the other \\(5\\) pupils: Binu pairs with \\(4\\) others, Chitra with the \\(3\\) after her, Dev with \\(2\\), Esha with \\(1\\), so \\(4 + 3 + 2 + 1 = 10\\) committees."
      },
      {
        "text": "\\(5\\) committees",
        "correct": false,
        "feedback": "Chose \\(5\\) committees. Chose only \\(1\\) more member to go with Asha; the committee needs \\(2\\) more members from the other \\(5\\) pupils, so \\(4 + 3 + 2 + 1 = 10\\) committees.",
        "misconceptionId": "G7-INCOMPLETE:d11-C"
      },
      {
        "text": "\\(15\\) committees",
        "correct": false,
        "feedback": "Chose \\(15\\) committees. Chose the \\(2\\) other members from all \\(6\\) pupils \\((5 + 4 + 3 + 2 + 1 = 15)\\), which could pick Asha again; they come from the other \\(5\\) pupils, so \\(4 + 3 + 2 + 1 = 10\\) committees.",
        "misconceptionId": "G7-COMPLEMENT:d11-D"
      }
    ],
    "backward": "No Stage 8 objective covers counting; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ORDERMATTERS:d11-A",
        "description": "Chose \\(20\\) committees",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Counted the \\(2\\) other members in order \\((5 × 4 = 20)\\); a committee has no order, so each pair of members was counted twice and \\(20 ÷ 2 = 10\\) committees.",
        "remediation": "Read whether order matters. If AB and BA are the same, count each pair once (divide ordered counts by 2). If order matters, count both."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d11-C",
        "description": "Chose \\(5\\) committees",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Chose only \\(1\\) more member to go with Asha; the committee needs \\(2\\) more members from the other \\(5\\) pupils, so \\(4 + 3 + 2 + 1 = 10\\) committees.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:d11-D",
        "description": "Chose \\(15\\) committees",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Chose the \\(2\\) other members from all \\(6\\) pupils \\((5 + 4 + 3 + 2 + 1 = 15)\\), which could pick Asha again; they come from the other \\(5\\) pupils, so \\(4 + 3 + 2 + 1 = 10\\) committees.",
        "remediation": "\"At least one\" = all − none. Count the ones to leave out, then take them from the total; do not give the left-out count as the answer."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "question": "A club has \\(6\\) pupils, with \\(2\\) more girls than boys. A game needs one boy and one girl. How many different games are possible?",
    "options": [
      {
        "text": "\\(8\\) games",
        "correct": true,
        "feedback": "Correct. Boys and girls make \\(6\\) and the girls are \\(2\\) more, so there are \\(2\\) boys and \\(4\\) girls; each boy can play each girl, so \\(2 × 4 = 8\\) games."
      },
      {
        "text": "\\(15\\) games",
        "correct": false,
        "feedback": "Chose \\(15\\) games. Counted every pair of the \\(6\\) pupils; a game needs one boy and one girl, so \\(2 × 4 = 8\\) games.",
        "misconceptionId": "G7-COUNT:d12-B"
      },
      {
        "text": "\\(9\\) games",
        "correct": false,
        "feedback": "Chose \\(9\\) games. Took \\(3\\) boys and \\(3\\) girls and ignored the clue; the girls are \\(2\\) more than the boys, so there are \\(2\\) boys and \\(4\\) girls and \\(2 × 4 = 8\\) games.",
        "misconceptionId": "G7-CONDITION:d12-C"
      },
      {
        "text": "\\(16\\) games",
        "correct": false,
        "feedback": "Chose \\(16\\) games. Counted a boy with a girl and a girl with a boy as different games \\((2 × 4 × 2 = 16)\\); a game is one boy with one girl, counted once, so \\(8\\) games.",
        "misconceptionId": "G7-COUNT:d12-D"
      }
    ],
    "backward": "No Stage 8 objective covers a deduction that fixes part of a count; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d12-B",
        "description": "Chose \\(15\\) games",
        "rootCause": "Counting Off-By-One — Counted every pair of the \\(6\\) pupils; a game needs one boy and one girl, so \\(2 × 4 = 8\\) games.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-CONDITION:d12-C",
        "description": "Chose \\(9\\) games",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Took \\(3\\) boys and \\(3\\) girls and ignored the clue; the girls are \\(2\\) more than the boys, so there are \\(2\\) boys and \\(4\\) girls and \\(2 × 4 = 8\\) games.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G7-COUNT:d12-D",
        "description": "Chose \\(16\\) games",
        "rootCause": "Counting Off-By-One — Counted a boy with a girl and a girl with a boy as different games \\((2 × 4 × 2 = 16)\\); a game is one boy with one girl, counted once, so \\(8\\) games.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Systematic listing and fence-post",
    "question": "Meena writes the multiples of \\(4\\) from \\(12\\) to \\(40\\). How many multiples are missing from her list? Listed: \\(12\\), \\(16\\), \\(24\\), \\(28\\), \\(36\\), \\(40\\)",
    "options": [
      {
        "text": "\\(8\\) numbers",
        "correct": false,
        "feedback": "Chose \\(8\\) numbers. Gave the size of the full list of multiples; she wrote \\(6\\) of the \\(8\\), so \\(8 − 6 = 2\\) numbers are missing.",
        "misconceptionId": "G7-OTHER:d13-A"
      },
      {
        "text": "\\(3\\) numbers",
        "correct": false,
        "feedback": "Chose \\(3\\) numbers. Counted \\(44\\) as missing too; \\(44\\) is beyond \\(40\\), so only \\(20\\) and \\(32\\) are missing, which is \\(2\\) numbers.",
        "misconceptionId": "G7-COUNT:d13-B"
      },
      {
        "text": "\\(6\\) numbers",
        "correct": false,
        "feedback": "Chose \\(6\\) numbers. Counted the multiples she did write; the question asks for the ones left out, \\(20\\) and \\(32\\), which is \\(2\\) numbers.",
        "misconceptionId": "G7-WRONGQ:d13-C"
      },
      {
        "text": "\\(2\\) numbers",
        "correct": true,
        "feedback": "Correct. The multiples of \\(4\\) from \\(12\\) to \\(40\\) are \\(12\\), \\(16\\), \\(20\\), \\(24\\), \\(28\\), \\(32\\), \\(36\\) and \\(40\\), which is \\(8\\) numbers; she wrote \\(6\\), so \\(8 − 6 = 2\\) numbers are missing, \\(20\\) and \\(32\\)."
      }
    ],
    "backward": "No Stage 8 objective covers finding the missing cases in a list; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d13-A",
        "description": "Chose \\(8\\) numbers",
        "rootCause": "Not Yet Grouped (Grade 7) — Gave the size of the full list of multiples; she wrote \\(6\\) of the \\(8\\), so \\(8 − 6 = 2\\) numbers are missing.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-COUNT:d13-B",
        "description": "Chose \\(3\\) numbers",
        "rootCause": "Counting Off-By-One — Counted \\(44\\) as missing too; \\(44\\) is beyond \\(40\\), so only \\(20\\) and \\(32\\) are missing, which is \\(2\\) numbers.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-WRONGQ:d13-C",
        "description": "Chose \\(6\\) numbers",
        "rootCause": "Wrong Value Reported — Counted the multiples she did write; the question asks for the ones left out, \\(20\\) and \\(32\\), which is \\(2\\) numbers.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "question": "Four different coins are tossed, and each case is which of the coins show heads. In how many cases does at least one coin show a head?",
    "options": [
      {
        "text": "\\(4\\) cases",
        "correct": false,
        "feedback": "Chose \\(4\\) cases. Counted only the cases with exactly one head (the head on the first, second, third or fourth coin); at least one head also allows two, three or four heads, so take the case with no head from the \\(16\\) cases: \\(16 − 1 = 15\\) cases.",
        "misconceptionId": "G7-CASEWORK:d14-A"
      },
      {
        "text": "\\(15\\) cases",
        "correct": true,
        "feedback": "Correct. Four different coins give \\(2 × 2 × 2 × 2 = 16\\) cases and only the case of four tails has no head, so at least one head in \\(16 − 1 = 15\\) cases."
      },
      {
        "text": "\\(14\\) cases",
        "correct": false,
        "feedback": "Chose \\(14\\) cases. Took away two cases as having no head; only the case of four tails has no head, so \\(16 − 1 = 15\\) cases.",
        "misconceptionId": "G7-CASEWORK:d14-C"
      },
      {
        "text": "\\(16\\) cases",
        "correct": false,
        "feedback": "Chose \\(16\\) cases. Counted every case of the four coins, including the case where all four show tails; take that case away: \\(16 − 1 = 15\\) cases.",
        "misconceptionId": "G7-CASEWORK:d14-D"
      }
    ],
    "backward": "Chapter 12 the complement of an event is all the outcomes without the outcomes of the event.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CASEWORK:d14-A",
        "description": "Chose \\(4\\) cases",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Counted only the cases with exactly one head (the head on the first, second, third or fourth coin); at least one head also allows two, three or four heads, so take the case with no head from the \\(16\\) cases: \\(16 − 1 = 15\\) cases.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G7-CASEWORK:d14-C",
        "description": "Chose \\(14\\) cases",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Took away two cases as having no head; only the case of four tails has no head, so \\(16 − 1 = 15\\) cases.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G7-CASEWORK:d14-D",
        "description": "Chose \\(16\\) cases",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Counted every case of the four coins, including the case where all four show tails; take that case away: \\(16 − 1 = 15\\) cases.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "question": "A lock code has two letters. The second letter must differ from the first. How many codes can be made from these letters? List: P, Q, R, S, T",
    "options": [
      {
        "text": "\\(20\\) codes",
        "correct": true,
        "feedback": "Correct. The first letter has \\(5\\) choices; the second cannot match it, so it has \\(4\\), and there are \\(5 × 4 = 20\\) codes."
      },
      {
        "text": "\\(9\\) codes",
        "correct": false,
        "feedback": "Chose \\(9\\) codes. Added the \\(5\\) choices and the \\(4\\) choices \\((5 + 4 = 9)\\); each first letter goes with each allowed second letter, so there are \\(5 × 4 = 20\\) codes.",
        "misconceptionId": "G7-REPEATRULE:d15-B"
      },
      {
        "text": "\\(25\\) codes",
        "correct": false,
        "feedback": "Chose \\(25\\) codes. Let the second letter match the first, giving \\(5 × 5\\); the second letter must differ, so it has \\(4\\) choices and there are \\(5 × 4 = 20\\) codes.",
        "misconceptionId": "G7-REPEATRULE:d15-C"
      },
      {
        "text": "\\(16\\) codes",
        "correct": false,
        "feedback": "Chose \\(16\\) codes. Took a letter away from both places \\((4 × 4 = 16)\\); the first letter keeps all \\(5\\) choices and only the second loses one, so there are \\(5 × 4 = 20\\) codes.",
        "misconceptionId": "G7-OVERLAP:d15-D"
      }
    ],
    "backward": "No Stage 8 objective covers counting a code with a condition; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REPEATRULE:d15-B",
        "description": "Chose \\(9\\) codes",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Added the \\(5\\) choices and the \\(4\\) choices \\((5 + 4 = 9)\\); each first letter goes with each allowed second letter, so there are \\(5 × 4 = 20\\) codes.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G7-REPEATRULE:d15-C",
        "description": "Chose \\(25\\) codes",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Let the second letter match the first, giving \\(5 × 5\\); the second letter must differ, so it has \\(4\\) choices and there are \\(5 × 4 = 20\\) codes.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G7-OVERLAP:d15-D",
        "description": "Chose \\(16\\) codes",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took a letter away from both places \\((4 × 4 = 16)\\); the first letter keeps all \\(5\\) choices and only the second loses one, so there are \\(5 × 4 = 20\\) codes.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Deduction",
    "question": "Asha, Binu and Chitra have \\(4\\), \\(6\\) and \\(9\\) stickers, one each. Use the clues. Which statement is true? Clues: \\(1\\)) Asha has more stickers than Binu; \\(2\\)) Chitra has the fewest",
    "options": [
      {
        "text": "Asha has \\(6\\) stickers",
        "correct": false,
        "feedback": "Chose Asha has \\(6\\) stickers. Clue \\(2\\) gives Chitra the fewest, \\(4\\) stickers, which leaves \\(6\\) and \\(9\\) for the others; clue \\(1\\) gives Asha the larger number, \\(9\\), so Binu has \\(6\\).",
        "misconceptionId": "G7-CLUEREV:d16-A"
      },
      {
        "text": "Binu has \\(9\\) stickers",
        "correct": false,
        "feedback": "Chose Binu has \\(9\\) stickers. Read clue \\(1\\) the wrong way round; Asha has more than Binu, so the \\(9\\) goes to Asha and Binu has \\(6\\) stickers.",
        "misconceptionId": "G7-CLUEREV:d16-B"
      },
      {
        "text": "Binu has \\(6\\) stickers",
        "correct": true,
        "feedback": "Correct. Chitra has the fewest, \\(4\\) stickers; Asha has more than Binu, so Asha has \\(9\\) stickers and Binu has \\(6\\)."
      },
      {
        "text": "Chitra has \\(6\\) stickers",
        "correct": false,
        "feedback": "Chose Chitra has \\(6\\) stickers. Left out clue \\(2\\); Chitra has the fewest, which is \\(4\\) stickers, so Binu has the \\(6\\).",
        "misconceptionId": "G7-CLUEREV:d16-D"
      }
    ],
    "backward": "No Stage 8 objective covers solving a clue puzzle by elimination; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CLUEREV:d16-A",
        "description": "Chose Asha has \\(6\\) stickers",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Clue \\(2\\) gives Chitra the fewest, \\(4\\) stickers, which leaves \\(6\\) and \\(9\\) for the others; clue \\(1\\) gives Asha the larger number, \\(9\\), so Binu has \\(6\\).",
        "remediation": "Use every clue, and read each comparison the right way round: \"A before B\" puts A first. Check the final answer against each clue."
      },
      {
        "misconceptionId": "G7-CLUEREV:d16-B",
        "description": "Chose Binu has \\(9\\) stickers",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read clue \\(1\\) the wrong way round; Asha has more than Binu, so the \\(9\\) goes to Asha and Binu has \\(6\\) stickers.",
        "remediation": "Use every clue, and read each comparison the right way round: \"A before B\" puts A first. Check the final answer against each clue."
      },
      {
        "misconceptionId": "G7-CLUEREV:d16-D",
        "description": "Chose Chitra has \\(6\\) stickers",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Left out clue \\(2\\); Chitra has the fewest, which is \\(4\\) stickers, so Binu has the \\(6\\).",
        "remediation": "Use every clue, and read each comparison the right way round: \"A before B\" puts A first. Check the final answer against each clue."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "question": "Four children stand in a row. Dev must not stand last. How many arrangements are possible? List: Dev, Esha, Farid, Gopal",
    "options": [
      {
        "text": "\\(24\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(24\\) arrangements. Counted every way to put the \\(4\\) children in a row \\((4 × 3 × 2 × 1 = 24)\\) and ignored the rule; the \\(6\\) arrangements with Dev last must be taken away, so \\(24 − 6 = 18\\) arrangements.",
        "misconceptionId": "G7-CONDITION:d17-A"
      },
      {
        "text": "\\(6\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(6\\) arrangements. Counted the arrangements with Dev last \\((3 × 2 × 1 = 6)\\), which are the ones not allowed; the allowed ones are \\(24 − 6 = 18\\) arrangements.",
        "misconceptionId": "G7-REPEATRULE:d17-B"
      },
      {
        "text": "\\(21\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(21\\) arrangements. Took away only \\(3\\) from \\(24\\); with Dev last the other \\(3\\) children can stand in \\(3 × 2 × 1 = 6\\) ways, so \\(24 − 6 = 18\\) arrangements.",
        "misconceptionId": "G7-INCOMPLETE:d17-C"
      },
      {
        "text": "\\(18\\) arrangements",
        "correct": true,
        "feedback": "Correct. All \\(4\\) children in a row give \\(4 × 3 × 2 × 1 = 24\\) arrangements, and Dev is last in \\(3 × 2 × 1 = 6\\) of them, so \\(24 − 6 = 18\\) arrangements."
      }
    ],
    "backward": "No Stage 8 objective covers counting; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONDITION:d17-A",
        "description": "Chose \\(24\\) arrangements",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted every way to put the \\(4\\) children in a row \\((4 × 3 × 2 × 1 = 24)\\) and ignored the rule; the \\(6\\) arrangements with Dev last must be taken away, so \\(24 − 6 = 18\\) arrangements.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G7-REPEATRULE:d17-B",
        "description": "Chose \\(6\\) arrangements",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Counted the arrangements with Dev last \\((3 × 2 × 1 = 6)\\), which are the ones not allowed; the allowed ones are \\(24 − 6 = 18\\) arrangements.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d17-C",
        "description": "Chose \\(21\\) arrangements",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only \\(3\\) from \\(24\\); with Dev last the other \\(3\\) children can stand in \\(3 × 2 × 1 = 6\\) ways, so \\(24 − 6 = 18\\) arrangements.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "question": "A coin is tossed and a \\(5\\)-section spinner (numbered \\(1\\) to \\(5\\)) is spun. Find the probability of a head and an even number, as a percentage.",
    "options": [
      {
        "text": "\\(40\\%\\)",
        "correct": false,
        "feedback": "Chose \\(40\\%\\). Used only the spinner, \\(2\\) even sections of \\(5\\); the coin must also show a head, so \\(2\\) of the \\(10\\) outcomes, \\(\\frac{2}{10} = 20\\%\\).",
        "misconceptionId": "G7-INCOMPLETE:d18-A"
      },
      {
        "text": "\\(50\\%\\)",
        "correct": false,
        "feedback": "Chose \\(50\\%\\). Used only the coin, \\(1\\) of \\(2\\); the spinner must also show an even number, so \\(2\\) of the \\(10\\) outcomes, \\(\\frac{2}{10} = 20\\%\\).",
        "misconceptionId": "G7-INCOMPLETE:d18-B"
      },
      {
        "text": "\\(20\\%\\)",
        "correct": true,
        "feedback": "Correct. The coin and the spinner give \\(2 × 5 = 10\\) outcomes and only H2 and H4 show a head with an even number, so the probability is \\(\\frac{2}{10} = \\frac{1}{5} = 20\\%\\)."
      },
      {
        "text": "\\(80\\%\\)",
        "correct": false,
        "feedback": "Chose \\(80\\%\\). Gave the outcomes that are not a head with an even number (\\(8\\) of \\(10\\)); the question asks for a head with an even number, \\(\\frac{2}{10} = 20\\%\\).",
        "misconceptionId": "G7-WRONGQ:d18-D"
      }
    ],
    "backward": "Chapter 12 probability from a list of equally likely outcomes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d18-A",
        "description": "Chose \\(40\\%\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used only the spinner, \\(2\\) even sections of \\(5\\); the coin must also show a head, so \\(2\\) of the \\(10\\) outcomes, \\(\\frac{2}{10} = 20\\%\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d18-B",
        "description": "Chose \\(50\\%\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used only the coin, \\(1\\) of \\(2\\); the spinner must also show an even number, so \\(2\\) of the \\(10\\) outcomes, \\(\\frac{2}{10} = 20\\%\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-WRONGQ:d18-D",
        "description": "Chose \\(80\\%\\)",
        "rootCause": "Wrong Value Reported — Gave the outcomes that are not a head with an even number (\\(8\\) of \\(10\\)); the question asks for a head with an even number, \\(\\frac{2}{10} = 20\\%\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Systematic listing and fence-post",
    "question": "Asha writes every entry with a first number from \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) and a second number from \\(3\\), \\(5\\), \\(6\\). How many entries have the first number smaller than the second?",
    "options": [
      {
        "text": "\\(14\\) entries",
        "correct": false,
        "feedback": "Chose \\(14\\) entries. Counted the entries where the first number is smaller or equal; equal numbers are not smaller, so the \\(3\\) equal entries go and there are \\(11\\) entries.",
        "misconceptionId": "G7-PROBTOTAL:d19-A"
      },
      {
        "text": "\\(11\\) entries",
        "correct": true,
        "feedback": "Correct. A second number of \\(3\\) has the first numbers \\(1\\) and \\(2\\), which is \\(2\\) entries; \\(5\\) has \\(1\\), \\(2\\), \\(3\\) and \\(4\\), which is \\(4\\) entries; \\(6\\) has \\(1\\) to \\(5\\), which is \\(5\\) entries; \\(2 + 4 + 5 = 11\\) entries."
      },
      {
        "text": "\\(5\\) entries",
        "correct": false,
        "feedback": "Chose \\(5\\) entries. Counted only the entries whose second number is \\(6\\); the second numbers \\(3\\) and \\(5\\) count too, so \\(2 + 4 + 5 = 11\\) entries.",
        "misconceptionId": "G7-COUNT:d19-C"
      },
      {
        "text": "\\(18\\) entries",
        "correct": false,
        "feedback": "Chose \\(18\\) entries. Counted every entry \\((6 × 3 = 18)\\); the question keeps only those with the first number smaller, which is \\(2 + 4 + 5 = 11\\) entries.",
        "misconceptionId": "G7-COUNT:d19-D"
      }
    ],
    "backward": "Chapter 12 listing the outcomes of an experiment for writing every pair in a fixed order.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:d19-A",
        "description": "Chose \\(14\\) entries",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted the entries where the first number is smaller or equal; equal numbers are not smaller, so the \\(3\\) equal entries go and there are \\(11\\) entries.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-COUNT:d19-C",
        "description": "Chose \\(5\\) entries",
        "rootCause": "Counting Off-By-One — Counted only the entries whose second number is \\(6\\); the second numbers \\(3\\) and \\(5\\) count too, so \\(2 + 4 + 5 = 11\\) entries.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-COUNT:d19-D",
        "description": "Chose \\(18\\) entries",
        "rootCause": "Counting Off-By-One — Counted every entry \\((6 × 3 = 18)\\); the question keeps only those with the first number smaller, which is \\(2 + 4 + 5 = 11\\) entries.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "question": "A table shows how the \\(55\\) pupils of a class play two games. How many play neither game? Table: Columns kabaddi, not kabaddi; cricket — \\(18\\), \\(12\\); not cricket — \\(9\\), ☐",
    "options": [
      {
        "text": "\\(16\\) pupils",
        "correct": true,
        "feedback": "Correct. The four cells add up to the \\(55\\) pupils, so the empty cell is \\(55 − 18 − 12 − 9 = 16\\) pupils."
      },
      {
        "text": "\\(39\\) pupils",
        "correct": false,
        "feedback": "Chose \\(39\\) pupils. Added the three cells that are filled \\((18 + 12 + 9 = 39)\\); these pupils play at least one game, and those who play neither are the rest, \\(55 − 39 = 16\\) pupils.",
        "misconceptionId": "G7-OVERLAP:d20-B"
      },
      {
        "text": "\\(28\\) pupils",
        "correct": false,
        "feedback": "Chose \\(28\\) pupils. Counted everyone in the right-hand column, the pupils who do not play kabaddi; \\(12\\) of them play cricket, so the empty cell holds only the rest, \\(55 − 18 − 12 − 9 = 16\\) pupils.",
        "misconceptionId": "G7-COUNT:d20-C"
      },
      {
        "text": "\\(12\\) pupils",
        "correct": false,
        "feedback": "Chose \\(12\\) pupils. Read the cell above the empty one, the \\(12\\) who play cricket but not kabaddi; the empty cell is for the pupils who play neither, \\(55 − 18 − 12 − 9 = 16\\) pupils.",
        "misconceptionId": "G7-OVERLAP:d20-D"
      }
    ],
    "backward": "Chapter 11 reading a two-way table to find a missing cell.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:d20-B",
        "description": "Chose \\(39\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the three cells that are filled \\((18 + 12 + 9 = 39)\\); these pupils play at least one game, and those who play neither are the rest, \\(55 − 39 = 16\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-COUNT:d20-C",
        "description": "Chose \\(28\\) pupils",
        "rootCause": "Counting Off-By-One — Counted everyone in the right-hand column, the pupils who do not play kabaddi; \\(12\\) of them play cricket, so the empty cell holds only the rest, \\(55 − 18 − 12 − 9 = 16\\) pupils.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-OVERLAP:d20-D",
        "description": "Chose \\(12\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Read the cell above the empty one, the \\(12\\) who play cricket but not kabaddi; the empty cell is for the pupils who play neither, \\(55 − 18 − 12 − 9 = 16\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "question": "A pizza is one base and one topping. There are \\(3\\) bases and \\(4\\) toppings. Which statement about the number of pizzas is correct?",
    "options": [
      {
        "text": "Add: the \\(3\\) bases and the \\(4\\) toppings make \\(3 + 4 = 7\\) pizzas",
        "correct": false,
        "feedback": "Chose Add: the \\(3\\) bases and the \\(4\\) toppings make \\(3 + 4 = 7\\) pizzas. A pizza is a base together with a topping, not one or the other; each base goes with all \\(4\\) toppings, so there are \\(3 × 4 = 12\\) pizzas.",
        "misconceptionId": "G7-OTHER:d21-A"
      },
      {
        "text": "Multiply, then double: \\(3 × 4 = 12\\) for base then topping and \\(12\\) more for topping then base, so \\(24\\) pizzas",
        "correct": false,
        "feedback": "Chose Multiply, then double: \\(3 × 4 = 12\\) for base then topping and \\(12\\) more for topping then base, so \\(24\\) pizzas. A pizza is one base with one topping, and naming the topping first does not make a new pizza, so the \\(12\\) pizzas are not doubled.",
        "misconceptionId": "G7-PROBTOTAL:d21-B"
      },
      {
        "text": "Multiply: each of the \\(3\\) bases goes with all \\(4\\) toppings, so \\(3 × 4 = 12\\) pizzas",
        "correct": true,
        "feedback": "Correct. Each of the \\(3\\) bases can be paired with each of the \\(4\\) toppings, so the pairs are counted by multiplying: \\(3 × 4 = 12\\) pizzas."
      },
      {
        "text": "Take the shorter list: every pizza has one of the \\(3\\) bases, so \\(3\\) pizzas",
        "correct": false,
        "feedback": "Chose Take the shorter list: every pizza has one of the \\(3\\) bases, so \\(3\\) pizzas. The topping changes the pizza too; each base goes with all \\(4\\) toppings, so there are \\(3 × 4 = 12\\) pizzas.",
        "misconceptionId": "G7-OTHER:d21-D"
      }
    ],
    "backward": "No Stage 8 objective covers explaining why choices multiply; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d21-A",
        "description": "Chose Add: the \\(3\\) bases and the \\(4\\) toppings make \\(3 + 4 = 7\\) pizzas",
        "rootCause": "Not Yet Grouped (Grade 7) — A pizza is a base together with a topping, not one or the other; each base goes with all \\(4\\) toppings, so there are \\(3 × 4 = 12\\) pizzas.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d21-B",
        "description": "Chose Multiply, then double: \\(3 × 4 = 12\\) for base then topping and \\(12\\) more for topping then base, so \\(24\\) pizzas",
        "rootCause": "Probability Not Put Over All the Outcomes — A pizza is one base with one topping, and naming the topping first does not make a new pizza, so the \\(12\\) pizzas are not doubled.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-OTHER:d21-D",
        "description": "Chose Take the shorter list: every pizza has one of the \\(3\\) bases, so \\(3\\) pizzas",
        "rootCause": "Not Yet Grouped (Grade 7) — The topping changes the pizza too; each base goes with all \\(4\\) toppings, so there are \\(3 × 4 = 12\\) pizzas.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Deduction",
    "question": "Meena gave half of her stickers to her sister, then bought \\(3\\) more. She now has \\(12\\) stickers. How many stickers did she start with?",
    "options": [
      {
        "text": "\\(21\\) stickers",
        "correct": false,
        "feedback": "Chose \\(21\\) stickers. Doubled the \\(12\\) first and then took off the \\(3\\) \\((24 − 3 = 21)\\); the steps are undone in the opposite order, so take off the \\(3\\) bought first \\((12 − 3 = 9)\\) and then double.",
        "misconceptionId": "G7-WORKBACK:d22-A"
      },
      {
        "text": "\\(9\\) stickers",
        "correct": false,
        "feedback": "Chose \\(9\\) stickers. Took off the \\(3\\) bought but did not undo the giving away of half; \\(9\\) is what she had after that, so she started with \\(9 × 2 = 18\\) stickers.",
        "misconceptionId": "G7-WORKBACK:d22-B"
      },
      {
        "text": "\\(24\\) stickers",
        "correct": false,
        "feedback": "Chose \\(24\\) stickers. Doubled the \\(12\\) but forgot the \\(3\\) she bought; the \\(3\\) comes off first, \\(12 − 3 = 9\\), and then \\(9 × 2 = 18\\) stickers.",
        "misconceptionId": "G7-WORKBACK:d22-C"
      },
      {
        "text": "\\(18\\) stickers",
        "correct": true,
        "feedback": "Correct. After the \\(3\\) bought she has \\(12\\), so before them she had \\(12 − 3 = 9\\); that is half of what she started with, so she started with \\(9 × 2 = 18\\) stickers."
      }
    ],
    "backward": "Chapter 5 undoing steps in an equation, here undoing the steps of a story.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORKBACK:d22-A",
        "description": "Chose \\(21\\) stickers",
        "rootCause": "Inverse Operation Not Used When Working Back — Doubled the \\(12\\) first and then took off the \\(3\\) \\((24 − 3 = 21)\\); the steps are undone in the opposite order, so take off the \\(3\\) bought first \\((12 − 3 = 9)\\) and then double.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G7-WORKBACK:d22-B",
        "description": "Chose \\(9\\) stickers",
        "rootCause": "Inverse Operation Not Used When Working Back — Took off the \\(3\\) bought but did not undo the giving away of half; \\(9\\) is what she had after that, so she started with \\(9 × 2 = 18\\) stickers.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G7-WORKBACK:d22-C",
        "description": "Chose \\(24\\) stickers",
        "rootCause": "Inverse Operation Not Used When Working Back — Doubled the \\(12\\) but forgot the \\(3\\) she bought; the \\(3\\) comes off first, \\(12 − 3 = 9\\), and then \\(9 × 2 = 18\\) stickers.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "question": "Five guests sit in a row of \\(5\\) seats. The chief guest, Mr Rao, always takes the left end seat. How many seatings are possible? List: Mr Rao, Anil, Bela, Chitra, Dev",
    "options": [
      {
        "text": "\\(24\\) seatings",
        "correct": true,
        "feedback": "Correct. Mr Rao's seat is fixed, so the other \\(4\\) guests fill the \\(4\\) seats left: \\(4\\) choices for the next seat, then \\(3\\), \\(2\\) and \\(1\\), so \\(4 × 3 × 2 × 1 = 24\\) seatings."
      },
      {
        "text": "\\(120\\) seatings",
        "correct": false,
        "feedback": "Chose \\(120\\) seatings. Counted all \\(5\\) guests as free \\((5 × 4 × 3 × 2 × 1 = 120)\\); Mr Rao's seat is fixed, so only the other \\(4\\) guests change places: \\(4 × 3 × 2 × 1 = 24\\) seatings.",
        "misconceptionId": "G7-COUNT:d23-B"
      },
      {
        "text": "\\(4\\) seatings",
        "correct": false,
        "feedback": "Chose \\(4\\) seatings. Counted the \\(4\\) guests left, not the ways to seat them; the next seat has \\(4\\) choices, then \\(3\\), then \\(2\\), then \\(1\\), so \\(4 × 3 × 2 × 1 = 24\\) seatings.",
        "misconceptionId": "G7-COUNT:d23-C"
      },
      {
        "text": "\\(20\\) seatings",
        "correct": false,
        "feedback": "Chose \\(20\\) seatings. Gave the next seat \\(5\\) choices, as if Mr Rao could take it as well, and stopped after two seats \\((5 × 4 = 20)\\); his seat is fixed, so the four seats left have \\(4\\) choices, then \\(3\\), \\(2\\) and \\(1\\), which is \\(24\\) seatings.",
        "misconceptionId": "G7-OTHER:d23-D"
      }
    ],
    "backward": "No Stage 8 objective covers counting; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d23-B",
        "description": "Chose \\(120\\) seatings",
        "rootCause": "Counting Off-By-One — Counted all \\(5\\) guests as free \\((5 × 4 × 3 × 2 × 1 = 120)\\); Mr Rao's seat is fixed, so only the other \\(4\\) guests change places: \\(4 × 3 × 2 × 1 = 24\\) seatings.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-COUNT:d23-C",
        "description": "Chose \\(4\\) seatings",
        "rootCause": "Counting Off-By-One — Counted the \\(4\\) guests left, not the ways to seat them; the next seat has \\(4\\) choices, then \\(3\\), then \\(2\\), then \\(1\\), so \\(4 × 3 × 2 × 1 = 24\\) seatings.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-OTHER:d23-D",
        "description": "Chose \\(20\\) seatings",
        "rootCause": "Not Yet Grouped (Grade 7) — Gave the next seat \\(5\\) choices, as if Mr Rao could take it as well, and stopped after two seats \\((5 × 4 = 20)\\); his seat is fixed, so the four seats left have \\(4\\) choices, then \\(3\\), \\(2\\) and \\(1\\), which is \\(24\\) seatings.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "question": "A coin is tossed three times. Find the probability of at least one head.",
    "options": [
      {
        "text": "\\(\\frac{1}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{8}\\). Gave the probability of three tails, the one outcome with no head; at least one head is every other outcome, \\(7\\) of \\(8\\), so \\(\\frac{7}{8}\\).",
        "misconceptionId": "G7-OVERLAP:d24-A"
      },
      {
        "text": "\\(\\frac{7}{8}\\)",
        "correct": true,
        "feedback": "Correct. Three tosses give \\(2 × 2 × 2 = 8\\) outcomes and only TTT has no head, so \\(8 − 1 = 7\\) outcomes have at least one head and the probability is \\(\\frac{7}{8}\\)."
      },
      {
        "text": "\\(\\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{8}\\). Counted only the outcomes with exactly one head (HTT, THT and TTH); at least one head also includes two heads and three heads, so \\(7\\) of \\(8\\).",
        "misconceptionId": "G7-COMPLEMENT:d24-C"
      },
      {
        "text": "\\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\). Used one toss; three tosses give \\(8\\) outcomes and \\(7\\) of them have a head, so the probability is \\(\\frac{7}{8}\\).",
        "misconceptionId": "G7-OTHER:d24-D"
      }
    ],
    "backward": "Chapter 12 probability from a list of equally likely outcomes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:d24-A",
        "description": "Chose \\(\\frac{1}{8}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Gave the probability of three tails, the one outcome with no head; at least one head is every other outcome, \\(7\\) of \\(8\\), so \\(\\frac{7}{8}\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:d24-C",
        "description": "Chose \\(\\frac{3}{8}\\)",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Counted only the outcomes with exactly one head (HTT, THT and TTH); at least one head also includes two heads and three heads, so \\(7\\) of \\(8\\).",
        "remediation": "\"At least one\" = all − none. Count the ones to leave out, then take them from the total; do not give the left-out count as the answer."
      },
      {
        "misconceptionId": "G7-OTHER:d24-D",
        "description": "Chose \\(\\frac{1}{2}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Used one toss; three tosses give \\(8\\) outcomes and \\(7\\) of them have a head, so the probability is \\(\\frac{7}{8}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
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
    "question": "Ravi lists a score entry for every home score from \\(1\\), \\(2\\), \\(4\\), \\(5\\), \\(7\\) with every away score from \\(2\\), \\(5\\), \\(6\\), \\(8\\). How many entries have the home score smaller than the away score?",
    "options": [
      {
        "text": "\\(15\\) entries",
        "correct": false,
        "feedback": "Chose \\(15\\) entries. Counted the entries where the home score is smaller or equal; equal scores are not smaller, so the \\(2\\) equal entries go and there are \\(13\\) entries.",
        "misconceptionId": "G7-PROBTOTAL:r1-A"
      },
      {
        "text": "\\(5\\) entries",
        "correct": false,
        "feedback": "Chose \\(5\\) entries. Counted the entries where the home score is larger than the away score; those are the other way round, and the smaller ones are \\(13\\) entries.",
        "misconceptionId": "G7-SWAP:r1-B"
      },
      {
        "text": "\\(7\\) entries",
        "correct": false,
        "feedback": "Chose \\(7\\) entries. Counted the entries where the home score is not smaller (\\(2\\) equal and \\(5\\) larger); the question asks for the smaller ones, which is \\(13\\) entries.",
        "misconceptionId": "G7-WRONGQ:r1-C"
      },
      {
        "text": "\\(13\\) entries",
        "correct": true,
        "feedback": "Correct. An away score of \\(2\\) has the home score \\(1\\), which is \\(1\\) entry; \\(5\\) has \\(1\\), \\(2\\) and \\(4\\), which is \\(3\\) entries; \\(6\\) has \\(1\\), \\(2\\), \\(4\\) and \\(5\\), which is \\(4\\) entries; \\(8\\) has \\(1\\), \\(2\\), \\(4\\), \\(5\\) and \\(7\\), which is \\(5\\) entries; \\(1 + 3 + 4 + 5 = 13\\) entries."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the entries where one number is smaller than the other.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:r1-A",
        "description": "Chose \\(15\\) entries",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted the entries where the home score is smaller or equal; equal scores are not smaller, so the \\(2\\) equal entries go and there are \\(13\\) entries.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-SWAP:r1-B",
        "description": "Chose \\(5\\) entries",
        "rootCause": "Values Swapped (Order Confused) — Counted the entries where the home score is larger than the away score; those are the other way round, and the smaller ones are \\(13\\) entries.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G7-WRONGQ:r1-C",
        "description": "Chose \\(7\\) entries",
        "rootCause": "Wrong Value Reported — Counted the entries where the home score is not smaller (\\(2\\) equal and \\(5\\) larger); the question asks for the smaller ones, which is \\(13\\) entries.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "question": "A stall asked \\(49\\) pupils about tea and samosas, and the table counts them. How many like neither? Table: Columns tea, not tea; samosa — \\(10\\), \\(14\\); not samosa — \\(12\\), ☐",
    "options": [
      {
        "text": "\\(14\\) pupils",
        "correct": false,
        "feedback": "Chose \\(14\\) pupils. Read the cell above the empty one, the \\(14\\) who like samosas but not tea; the empty cell is for the pupils who like neither, so \\(49 − 10 − 14 − 12 = 13\\) pupils.",
        "misconceptionId": "G7-OVERLAP:r2-A"
      },
      {
        "text": "\\(13\\) pupils",
        "correct": true,
        "feedback": "Correct. The four cells add up to the \\(49\\) pupils, so the empty cell is \\(49 − 10 − 14 − 12 = 13\\) pupils."
      },
      {
        "text": "\\(39\\) pupils",
        "correct": false,
        "feedback": "Chose \\(39\\) pupils. Took away only the \\(10\\) who like both \\((49 − 10 = 39)\\); the \\(14\\) and the \\(12\\) who like just one thing must go too, so \\(49 − 10 − 14 − 12 = 13\\) pupils.",
        "misconceptionId": "G7-OVERLAP:r2-C"
      },
      {
        "text": "\\(26\\) pupils",
        "correct": false,
        "feedback": "Chose \\(26\\) pupils. Added the pupils who like just one thing \\((14 + 12 = 26)\\) and gave that group; the pupils who like neither are in the empty cell, \\(49 − 10 − 14 − 12 = 13\\) pupils.",
        "misconceptionId": "G7-OVERLAP:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the missing cell of a two-way table was found from the total.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:r2-A",
        "description": "Chose \\(14\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Read the cell above the empty one, the \\(14\\) who like samosas but not tea; the empty cell is for the pupils who like neither, so \\(49 − 10 − 14 − 12 = 13\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-OVERLAP:r2-C",
        "description": "Chose \\(39\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took away only the \\(10\\) who like both \\((49 − 10 = 39)\\); the \\(14\\) and the \\(12\\) who like just one thing must go too, so \\(49 − 10 − 14 − 12 = 13\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-OVERLAP:r2-D",
        "description": "Chose \\(26\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the pupils who like just one thing \\((14 + 12 = 26)\\) and gave that group; the pupils who like neither are in the empty cell, \\(49 − 10 − 14 − 12 = 13\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "question": "A badge is one colour and one shape. There are \\(5\\) colours and \\(2\\) shapes. Which statement about the number of badges is correct?",
    "options": [
      {
        "text": "Multiply: each of the \\(5\\) colours goes with both of the \\(2\\) shapes, so \\(5 × 2 = 10\\) badges",
        "correct": true,
        "feedback": "Correct. Each of the \\(5\\) colours can be paired with each of the \\(2\\) shapes, so the pairs are counted by multiplying: \\(5 × 2 = 10\\) badges."
      },
      {
        "text": "Square the longer list: every badge has a colour, so \\(5 × 5 = 25\\) badges",
        "correct": false,
        "feedback": "Chose Square the longer list: every badge has a colour, so \\(5 × 5 = 25\\) badges. The shape picks from \\(2\\) choices, not \\(5\\), so the second number is \\(2\\) and there are \\(5 × 2 = 10\\) badges.",
        "misconceptionId": "G7-REPEAT:r3-B"
      },
      {
        "text": "Pair them off: each of the \\(2\\) shapes is used once with a colour, so \\(2\\) badges",
        "correct": false,
        "feedback": "Chose Pair them off: each of the \\(2\\) shapes is used once with a colour, so \\(2\\) badges. Pairing each shape with one colour counts only \\(2\\) badges; every colour can also go with each shape, so there are \\(5 × 2 = 10\\) badges.",
        "misconceptionId": "G7-INCOMPLETE:r3-C"
      },
      {
        "text": "Add: the \\(5\\) colours and the \\(2\\) shapes make \\(5 + 2 = 7\\) badges",
        "correct": false,
        "feedback": "Chose Add: the \\(5\\) colours and the \\(2\\) shapes make \\(5 + 2 = 7\\) badges. A badge has a colour and a shape together, so the two lists are not added; each colour goes with both shapes, so there are \\(5 × 2 = 10\\) badges.",
        "misconceptionId": "G7-OVERLAP:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for explaining why choices multiply.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REPEAT:r3-B",
        "description": "Chose Square the longer list: every badge has a colour, so \\(5 × 5 = 25\\) badges",
        "rootCause": "Repeating Pattern Position Miscounted — The shape picks from \\(2\\) choices, not \\(5\\), so the second number is \\(2\\) and there are \\(5 × 2 = 10\\) badges.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r3-C",
        "description": "Chose Pair them off: each of the \\(2\\) shapes is used once with a colour, so \\(2\\) badges",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Pairing each shape with one colour counts only \\(2\\) badges; every colour can also go with each shape, so there are \\(5 × 2 = 10\\) badges.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-OVERLAP:r3-D",
        "description": "Chose Add: the \\(5\\) colours and the \\(2\\) shapes make \\(5 + 2 = 7\\) badges",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — A badge has a colour and a shape together, so the two lists are not added; each colour goes with both shapes, so there are \\(5 × 2 = 10\\) badges.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Deduction",
    "question": "Kiran won \\(4\\) points in a quiz round. A bonus round then doubled his total, and he now has \\(30\\) points. How many points did he have before the quiz round?",
    "options": [
      {
        "text": "\\(56\\) points",
        "correct": false,
        "feedback": "Chose \\(56\\) points. Doubled again and then took off \\(4\\) \\((30 × 2 − 4 = 56)\\); the bonus round doubled his total, so it is undone by halving: \\(30 ÷ 2 = 15\\), and then \\(15 − 4 = 11\\) points.",
        "misconceptionId": "G7-WORKBACK:r4-A"
      },
      {
        "text": "\\(13\\) points",
        "correct": false,
        "feedback": "Chose \\(13\\) points. Took off the \\(4\\) first and halved afterwards \\(((30 − 4) ÷ 2 = 13)\\); the bonus round came last, so it is undone first: \\(30 ÷ 2 = 15\\), and then \\(15 − 4 = 11\\) points.",
        "misconceptionId": "G7-WORKBACK:r4-B"
      },
      {
        "text": "\\(11\\) points",
        "correct": true,
        "feedback": "Correct. The bonus round came last, so undo it first: \\(30 ÷ 2 = 15\\); then undo the \\(4\\) points won: \\(15 − 4 = 11\\) points."
      },
      {
        "text": "\\(19\\) points",
        "correct": false,
        "feedback": "Chose \\(19\\) points. Halved correctly but then added the \\(4\\) \\((15 + 4 = 19)\\); the \\(4\\) points were won, so they are taken off: \\(15 − 4 = 11\\) points.",
        "misconceptionId": "G7-PRODRULE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for undoing a halving and an addition in the opposite order.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORKBACK:r4-A",
        "description": "Chose \\(56\\) points",
        "rootCause": "Inverse Operation Not Used When Working Back — Doubled again and then took off \\(4\\) \\((30 × 2 − 4 = 56)\\); the bonus round doubled his total, so it is undone by halving: \\(30 ÷ 2 = 15\\), and then \\(15 − 4 = 11\\) points.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G7-WORKBACK:r4-B",
        "description": "Chose \\(13\\) points",
        "rootCause": "Inverse Operation Not Used When Working Back — Took off the \\(4\\) first and halved afterwards \\(((30 − 4) ÷ 2 = 13)\\); the bonus round came last, so it is undone first: \\(30 ÷ 2 = 15\\), and then \\(15 − 4 = 11\\) points.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G7-PRODRULE:r4-D",
        "description": "Chose \\(19\\) points",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Halved correctly but then added the \\(4\\) \\((15 + 4 = 19)\\); the \\(4\\) points were won, so they are taken off: \\(15 − 4 = 11\\) points.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "question": "Four friends sit in a row of \\(4\\) seats at a film show. Meera always takes the aisle seat at the right end. How many seatings are possible? List: Meera, Dev, Esha, Farid",
    "options": [
      {
        "text": "\\(24\\) seatings",
        "correct": false,
        "feedback": "Chose \\(24\\) seatings. Counted all \\(4\\) friends in any seat \\((4 × 3 × 2 × 1 = 24)\\) and ignored the rule; Meera's seat is fixed, so the other \\(3\\) friends give \\(3 × 2 × 1 = 6\\) seatings.",
        "misconceptionId": "G7-CONDITION:r5-A"
      },
      {
        "text": "\\(6\\) seatings",
        "correct": true,
        "feedback": "Correct. Meera's seat is fixed, so the other \\(3\\) friends fill the \\(3\\) seats left: \\(3\\) choices, then \\(2\\), then \\(1\\), so \\(3 × 2 × 1 = 6\\) seatings."
      },
      {
        "text": "\\(27\\) seatings",
        "correct": false,
        "feedback": "Chose \\(27\\) seatings. Chose any of the \\(3\\) friends for each of the \\(3\\) free seats \\((3 × 3 × 3 = 27)\\), so a friend could sit twice; each friend takes one seat, so \\(3 × 2 × 1 = 6\\) seatings.",
        "misconceptionId": "G7-DOUBLE:r5-C"
      },
      {
        "text": "\\(9\\) seatings",
        "correct": false,
        "feedback": "Chose \\(9\\) seatings. Added the choices for the \\(3\\) free seats \\((3 + 3 + 3 = 9)\\); the choices are made one after the other, so they multiply: \\(3 × 2 × 1 = 6\\) seatings.",
        "misconceptionId": "G7-PRODRULE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for seating guests when one seat is fixed.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONDITION:r5-A",
        "description": "Chose \\(24\\) seatings",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted all \\(4\\) friends in any seat \\((4 × 3 × 2 × 1 = 24)\\) and ignored the rule; Meera's seat is fixed, so the other \\(3\\) friends give \\(3 × 2 × 1 = 6\\) seatings.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G7-DOUBLE:r5-C",
        "description": "Chose \\(27\\) seatings",
        "rootCause": "Number Counted Twice or Left Out — Chose any of the \\(3\\) friends for each of the \\(3\\) free seats \\((3 × 3 × 3 = 27)\\), so a friend could sit twice; each friend takes one seat, so \\(3 × 2 × 1 = 6\\) seatings.",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      },
      {
        "misconceptionId": "G7-PRODRULE:r5-D",
        "description": "Chose \\(9\\) seatings",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the choices for the \\(3\\) free seats \\((3 + 3 + 3 = 9)\\); the choices are made one after the other, so they multiply: \\(3 × 2 × 1 = 6\\) seatings.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "question": "Two spinners, each with \\(5\\) equal sections numbered \\(1\\) to \\(5\\), are spun together. Find the probability that at least one shows a \\(5\\).",
    "options": [
      {
        "text": "\\(\\frac{16}{25}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{16}{25}\\). Gave the probability that neither spinner shows a \\(5\\) (\\(4 × 4 = 16\\) of \\(25\\)); at least one \\(5\\) is the other \\(9\\) outcomes, so \\(\\frac{9}{25}\\).",
        "misconceptionId": "G7-OVERLAP:r6-A"
      },
      {
        "text": "\\(\\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{5}\\). Counted only the outcomes with a \\(5\\) on the first spinner (\\(5\\) of \\(25\\)); a \\(5\\) on the second spinner counts too, so \\(9\\) of \\(25\\).",
        "misconceptionId": "G7-COUNT:r6-B"
      },
      {
        "text": "\\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{5}\\). Counted \\(5\\) outcomes with a \\(5\\) on the first spinner and \\(5\\) with a \\(5\\) on the second (\\(10\\) in all), but (\\(5\\), \\(5\\)) is in both counts and counts once, so \\(9\\) of \\(25\\).",
        "misconceptionId": "G7-OVERLAP:r6-C"
      },
      {
        "text": "\\(\\frac{9}{25}\\)",
        "correct": true,
        "feedback": "Correct. Two spinners give \\(5 × 5 = 25\\) outcomes and \\(4 × 4 = 16\\) of them show no \\(5\\), so \\(25 − 16 = 9\\) outcomes have at least one \\(5\\) and the probability is \\(\\frac{9}{25}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for at least one as all the outcomes except none.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:r6-A",
        "description": "Chose \\(\\frac{16}{25}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Gave the probability that neither spinner shows a \\(5\\) (\\(4 × 4 = 16\\) of \\(25\\)); at least one \\(5\\) is the other \\(9\\) outcomes, so \\(\\frac{9}{25}\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-COUNT:r6-B",
        "description": "Chose \\(\\frac{1}{5}\\)",
        "rootCause": "Counting Off-By-One — Counted only the outcomes with a \\(5\\) on the first spinner (\\(5\\) of \\(25\\)); a \\(5\\) on the second spinner counts too, so \\(9\\) of \\(25\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-OVERLAP:r6-C",
        "description": "Chose \\(\\frac{2}{5}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Counted \\(5\\) outcomes with a \\(5\\) on the first spinner and \\(5\\) with a \\(5\\) on the second (\\(10\\) in all), but (\\(5\\), \\(5\\)) is in both counts and counts once, so \\(9\\) of \\(25\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Systematic listing and fence-post",
    "question": "A token shows a two-digit number whose digits add to \\(15\\). How many numbers could it be?",
    "options": [
      {
        "text": "\\(5\\) numbers",
        "correct": false,
        "feedback": "Chose \\(5\\) numbers. Let the tens digit be \\(5\\) with units digit \\(10\\); a digit is at most \\(9\\), so the tens digit starts at \\(6\\) and there are \\(4\\) numbers.",
        "misconceptionId": "G7-ATLEAST:r7-A"
      },
      {
        "text": "\\(9\\) numbers",
        "correct": false,
        "feedback": "Chose \\(9\\) numbers. Used every tens digit from \\(1\\) to \\(9\\); the units digit must make \\(15\\), so only the tens digits \\(6\\) to \\(9\\) work, which is \\(4\\) numbers.",
        "misconceptionId": "G7-INCOMPLETE:r7-B"
      },
      {
        "text": "\\(4\\) numbers",
        "correct": true,
        "feedback": "Correct. The tens digit runs from \\(6\\) to \\(9\\) and the units digit makes \\(15\\): \\(69\\), \\(78\\), \\(87\\) and \\(96\\), which is \\(4\\) numbers."
      },
      {
        "text": "\\(3\\) numbers",
        "correct": false,
        "feedback": "Chose \\(3\\) numbers. Stopped the list at \\(87\\) and missed \\(96\\), where the tens digit is \\(9\\); the tens digit runs from \\(6\\) to \\(9\\), so there are \\(4\\) numbers.",
        "misconceptionId": "G7-OTHER:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the two-digit numbers whose digits add to a given sum.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ATLEAST:r7-A",
        "description": "Chose \\(5\\) numbers",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Let the tens digit be \\(5\\) with units digit \\(10\\); a digit is at most \\(9\\), so the tens digit starts at \\(6\\) and there are \\(4\\) numbers.",
        "remediation": "At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r7-B",
        "description": "Chose \\(9\\) numbers",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used every tens digit from \\(1\\) to \\(9\\); the units digit must make \\(15\\), so only the tens digits \\(6\\) to \\(9\\) work, which is \\(4\\) numbers.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-OTHER:r7-D",
        "description": "Chose \\(3\\) numbers",
        "rootCause": "Not Yet Grouped (Grade 7) — Stopped the list at \\(87\\) and missed \\(96\\), where the tens digit is \\(9\\); the tens digit runs from \\(6\\) to \\(9\\), so there are \\(4\\) numbers.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "question": "A school has \\(60\\) pupils, and the Venn line shows who joined its music and art clubs. How many belong to both? Venn: only music \\(21\\), both ☐, only art \\(16\\), neither \\(6\\)",
    "options": [
      {
        "text": "\\(17\\) pupils",
        "correct": true,
        "feedback": "Correct. The four regions add up to the \\(60\\) pupils, so the overlap is \\(60 − 21 − 16 − 6 = 17\\) pupils."
      },
      {
        "text": "\\(54\\) pupils",
        "correct": false,
        "feedback": "Chose \\(54\\) pupils. Gave the pupils who are in at least one club \\((60 − 6 = 54)\\); the overlap is only those in both, and the \\(21\\) and the \\(16\\) are in one club each, so \\(54 − 21 − 16 = 17\\) pupils.",
        "misconceptionId": "G7-OVERLAP:r8-B"
      },
      {
        "text": "\\(16\\) pupils",
        "correct": false,
        "feedback": "Chose \\(16\\) pupils. Copied the number shown for art only; the pupils in both clubs are not shown, they are \\(60 − 21 − 16 − 6 = 17\\) pupils.",
        "misconceptionId": "G7-OVERLAP:r8-C"
      },
      {
        "text": "\\(23\\) pupils",
        "correct": false,
        "feedback": "Chose \\(23\\) pupils. Left the \\(6\\) pupils of neither club out of the taking away \\((60 − 21 − 16 = 23)\\); they are not in both clubs, so \\(60 − 21 − 16 − 6 = 17\\) pupils.",
        "misconceptionId": "G7-OVERLAP:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the overlap was found from the other three regions of a Venn line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:r8-B",
        "description": "Chose \\(54\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Gave the pupils who are in at least one club \\((60 − 6 = 54)\\); the overlap is only those in both, and the \\(21\\) and the \\(16\\) are in one club each, so \\(54 − 21 − 16 = 17\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-OVERLAP:r8-C",
        "description": "Chose \\(16\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Copied the number shown for art only; the pupils in both clubs are not shown, they are \\(60 − 21 − 16 − 6 = 17\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-OVERLAP:r8-D",
        "description": "Chose \\(23\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Left the \\(6\\) pupils of neither club out of the taking away \\((60 − 21 − 16 = 23)\\); they are not in both clubs, so \\(60 − 21 − 16 − 6 = 17\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "question": "Meena buys one bag and one bottle from a shop. How many ways can she choose? Choices: bag \\(4\\), bottle \\(5\\)",
    "options": [
      {
        "text": "\\(9\\) ways",
        "correct": false,
        "feedback": "Chose \\(9\\) ways. Added the \\(4\\) bags and the \\(5\\) bottles \\((4 + 5 = 9)\\); each bag goes with every bottle, so the pairs are counted by multiplying and there are \\(4 × 5 = 20\\) ways.",
        "misconceptionId": "G7-PRODRULE:r9-A"
      },
      {
        "text": "\\(25\\) ways",
        "correct": false,
        "feedback": "Chose \\(25\\) ways. Used the \\(5\\) bottles for both choices \\((5 × 5)\\); the bag has only \\(4\\) choices, so there are \\(4 × 5 = 20\\) ways.",
        "misconceptionId": "G7-OVERLAP:r9-B"
      },
      {
        "text": "\\(20\\) ways",
        "correct": true,
        "feedback": "Correct. Each of the \\(4\\) bags goes with each of the \\(5\\) bottles, so there are \\(4 × 5 = 20\\) ways."
      },
      {
        "text": "\\(16\\) ways",
        "correct": false,
        "feedback": "Chose \\(16\\) ways. Used the \\(4\\) bags for both choices \\((4 × 4)\\); the bottle has \\(5\\) choices, not \\(4\\), so there are \\(4 × 5 = 20\\) ways.",
        "misconceptionId": "G7-OVERLAP:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the choices of two stages.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PRODRULE:r9-A",
        "description": "Chose \\(9\\) ways",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(4\\) bags and the \\(5\\) bottles \\((4 + 5 = 9)\\); each bag goes with every bottle, so the pairs are counted by multiplying and there are \\(4 × 5 = 20\\) ways.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G7-OVERLAP:r9-B",
        "description": "Chose \\(25\\) ways",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Used the \\(5\\) bottles for both choices \\((5 × 5)\\); the bag has only \\(4\\) choices, so there are \\(4 × 5 = 20\\) ways.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-OVERLAP:r9-D",
        "description": "Chose \\(16\\) ways",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Used the \\(4\\) bags for both choices \\((4 × 4)\\); the bottle has \\(5\\) choices, not \\(4\\), so there are \\(4 × 5 = 20\\) ways.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Deduction",
    "question": "Read the clues. Which statement must be true? Clues: \\(1\\)) Kiran scored fewer points than Latha; \\(2\\)) Latha scored \\(9\\) points",
    "options": [
      {
        "text": "Kiran scored \\(9\\) points",
        "correct": false,
        "feedback": "Chose Kiran scored \\(9\\) points. Treated fewer than Latha as the same as Latha; Kiran's score is below Latha's \\(9\\) points, so it cannot be \\(9\\).",
        "misconceptionId": "G7-OTHER:r10-A"
      },
      {
        "text": "Kiran scored fewer than \\(9\\) points",
        "correct": true,
        "feedback": "Correct. Latha scored \\(9\\) points and Kiran scored fewer than Latha, so Kiran scored fewer than \\(9\\) points whatever her exact score is."
      },
      {
        "text": "Latha scored fewer than \\(9\\) points",
        "correct": false,
        "feedback": "Chose Latha scored fewer than \\(9\\) points. Mixed up the two girls; Latha scored exactly \\(9\\) points and it is Kiran who scored fewer.",
        "misconceptionId": "G7-ATLEAST:r10-C"
      },
      {
        "text": "Kiran scored at most \\(7\\) points",
        "correct": false,
        "feedback": "Chose Kiran scored at most \\(7\\) points. \\(7\\) or less is possible, but Kiran could also have scored \\(8\\) points; only fewer than \\(9\\) points holds in every case.",
        "misconceptionId": "G7-CASEWORK:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding what must be true from two clues.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:r10-A",
        "description": "Chose Kiran scored \\(9\\) points",
        "rootCause": "Not Yet Grouped (Grade 7) — Treated fewer than Latha as the same as Latha; Kiran's score is below Latha's \\(9\\) points, so it cannot be \\(9\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-ATLEAST:r10-C",
        "description": "Chose Latha scored fewer than \\(9\\) points",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Mixed up the two girls; Latha scored exactly \\(9\\) points and it is Kiran who scored fewer.",
        "remediation": "At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other."
      },
      {
        "misconceptionId": "G7-CASEWORK:r10-D",
        "description": "Chose Kiran scored at most \\(7\\) points",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — \\(7\\) or less is possible, but Kiran could also have scored \\(8\\) points; only fewer than \\(9\\) points holds in every case.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "question": "A table-tennis club has \\(7\\) players. Every two players play each other once. The order does not matter. How many pairs of players are there? List: Asha, Binu, Chitra, Dev, Esha, Farid, Gopal",
    "options": [
      {
        "text": "\\(14\\) pairs",
        "correct": false,
        "feedback": "Chose \\(14\\) pairs. Added the \\(7\\) players to the \\(7\\) players \\((7 + 7 = 14)\\); pairs are found by listing, \\(6 + 5 + 4 + 3 + 2 + 1 = 21\\) pairs.",
        "misconceptionId": "G7-PRODRULE:r11-A"
      },
      {
        "text": "\\(42\\) pairs",
        "correct": false,
        "feedback": "Chose \\(42\\) pairs. Counted each player with every other player \\((7 × 6 = 42)\\), so each pair twice; a pair is two players, so \\(42 ÷ 2 = 21\\) pairs.",
        "misconceptionId": "G7-COUNT:r11-B"
      },
      {
        "text": "\\(7\\) pairs",
        "correct": false,
        "feedback": "Chose \\(7\\) pairs. Counted the players, not the pairs; the first player pairs with \\(6\\) others, the next with \\(5\\) more, and so on, so \\(6 + 5 + 4 + 3 + 2 + 1 = 21\\) pairs.",
        "misconceptionId": "G7-COUNT:r11-C"
      },
      {
        "text": "\\(21\\) pairs",
        "correct": true,
        "feedback": "Correct. The first player pairs with \\(6\\) others, the next with the \\(5\\) after, and so on, so \\(6 + 5 + 4 + 3 + 2 + 1 = 21\\) pairs."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting pairs by an organised list.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PRODRULE:r11-A",
        "description": "Chose \\(14\\) pairs",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(7\\) players to the \\(7\\) players \\((7 + 7 = 14)\\); pairs are found by listing, \\(6 + 5 + 4 + 3 + 2 + 1 = 21\\) pairs.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G7-COUNT:r11-B",
        "description": "Chose \\(42\\) pairs",
        "rootCause": "Counting Off-By-One — Counted each player with every other player \\((7 × 6 = 42)\\), so each pair twice; a pair is two players, so \\(42 ÷ 2 = 21\\) pairs.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-COUNT:r11-C",
        "description": "Chose \\(7\\) pairs",
        "rootCause": "Counting Off-By-One — Counted the players, not the pairs; the first player pairs with \\(6\\) others, the next with \\(5\\) more, and so on, so \\(6 + 5 + 4 + 3 + 2 + 1 = 21\\) pairs.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "question": "Spinners with \\(4\\) and \\(5\\) equal sections, each numbered from \\(1\\), are spun together. Find the probability that the sum is \\(7\\).",
    "options": [
      {
        "text": "\\(\\frac{3}{20}\\)",
        "correct": true,
        "feedback": "Correct. The spinners give \\(4 × 5 = 20\\) outcomes and the sum is \\(7\\) for (\\(2\\), \\(5\\)), (\\(3\\), \\(4\\)) and (\\(4\\), \\(3\\)), so the probability is \\(\\frac{3}{20}\\)."
      },
      {
        "text": "\\(\\frac{7}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{20}\\). Counted the \\(4\\) outcomes with a sum of \\(6\\) as well as the \\(3\\) with a sum of \\(7\\) (\\(7\\) of \\(20\\)); the question asks for a sum of exactly \\(7\\), which is \\(3\\) of \\(20\\), so \\(\\frac{3}{20}\\).",
        "misconceptionId": "G7-WRONGQ:r12-B"
      },
      {
        "text": "\\(\\frac{3}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{10}\\). Counted the outcomes with a sum of at least \\(7\\) (\\(6\\) of \\(20\\)); the question asks for a sum of exactly \\(7\\), which is \\(3\\) of \\(20\\), so \\(\\frac{3}{20}\\).",
        "misconceptionId": "G7-WRONGQ:r12-C"
      },
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\). Took the total as \\(4 + 5 = 9\\) outcomes; the spinners give \\(4 × 5 = 20\\) outcomes, and \\(3\\) of them have a sum of \\(7\\), so \\(\\frac{3}{20}\\).",
        "misconceptionId": "G7-PROBTOTAL:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the probability of a sum from a list of the outcomes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:r12-B",
        "description": "Chose \\(\\frac{7}{20}\\)",
        "rootCause": "Wrong Value Reported — Counted the \\(4\\) outcomes with a sum of \\(6\\) as well as the \\(3\\) with a sum of \\(7\\) (\\(7\\) of \\(20\\)); the question asks for a sum of exactly \\(7\\), which is \\(3\\) of \\(20\\), so \\(\\frac{3}{20}\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-WRONGQ:r12-C",
        "description": "Chose \\(\\frac{3}{10}\\)",
        "rootCause": "Wrong Value Reported — Counted the outcomes with a sum of at least \\(7\\) (\\(6\\) of \\(20\\)); the question asks for a sum of exactly \\(7\\), which is \\(3\\) of \\(20\\), so \\(\\frac{3}{20}\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:r12-D",
        "description": "Chose \\(\\frac{1}{3}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Took the total as \\(4 + 5 = 9\\) outcomes; the spinners give \\(4 × 5 = 20\\) outcomes, and \\(3\\) of them have a sum of \\(7\\), so \\(\\frac{3}{20}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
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
  title: "Counting and Logic — Core Fluency",
  subtitle: "Grade 7 · Level 1 · Core Fluency",
  description: "Systematic listing and fence-posts, the rule of product with constraints, ordered and unordered selections, casework, complement and overlap, and deduction — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: listing and counting possibilities in an organised way, the rule of product, choosing and arranging with a condition, casework and complements, reasoning from clues, and questions that join two of these ideas. Write your working on paper before you choose. In this chapter a way is one different result that is counted once, and a question may ask how many ways, routes, lists or arrangements there are. An organised list writes the cases down in a fixed pattern so that none is missed or repeated. Each question says whether the choices are in order or not in order: in order means that the same objects in a different order are different cases, and not in order means that only which objects are chosen matters. A route follows the roads shown from one place to another, and every road is one-way and is used only in the direction shown. A statement is always true when it holds in every case, and a counterexample is one case that shows a statement is not always true. Information is shown in lines. A List line names the objects, such as List: red, blue, green. A Listed line shows cases already written down, separated by commas. A Choices line gives the stages of a task and the number of choices at each stage, such as Choices: shirt 3, cap 2. A Table line shows rows, each its name, a dash and its cells, separated by semicolons, and a blank ☐ stands for one missing value. A Venn line gives the four regions of two overlapping groups: only the first, both, only the second, and neither. A Net line gives one-way roads between places, each such as A-B 3, a road from A to B that is 3 long; when the question asks only about routes, a road may be written without its length, such as A-B. A Grid line gives a street grid, such as Grid: 3 by 2, with 3 blocks across and 2 blocks up; a corner is written (x, y), counting x blocks across and y blocks up from the bottom-left corner (0, 0), and a blocked street is named by its two corners. A Clues line gives numbered clues, and Step lines show a working one line at a time. Where a question shows a map or a cube, a value that the question asks for is not printed on it. Where a rule is needed, the question gives it. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
